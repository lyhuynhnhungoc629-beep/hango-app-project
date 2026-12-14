'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Camera,
  CheckCircle2,
  KeyRound,
  LogOut,
  Mail,
  Save,
  Settings,
  Trash2,
  User as UserIcon,
} from 'lucide-react'
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  updateProfile,
} from 'firebase/auth'
import { AppShell, RequireAuth } from '@/components/hango/app-shell'
import { useAuth } from '@/lib/auth-context'

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }
  return name.slice(0, 2).toUpperCase() || 'HG'
}

/**
 * Nén và thu nhỏ ảnh đại diện về tối đa 256x256 để lưu nhanh vào hồ sơ
 */
function resizeAvatarToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Tệp ảnh không hợp lệ.'))
      img.onload = () => {
        const size = 256
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('Trình duyệt không hỗ trợ xử lý ảnh.'))
          return
        }
        const minSide = Math.min(img.width, img.height)
        const sx = (img.width - minSide) / 2
        const sy = (img.height - minSide) / 2
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size)
        resolve(canvas.toDataURL('image/jpeg', 0.86))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

export default function SettingsPage() {
  const router = useRouter()
  const { user, profile, token, refreshProfile, sendResetPassword, logout } = useAuth()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [displayName, setDisplayName] = useState('')
  const [photoURL, setPhotoURL] = useState<string | null>(null)
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileNotice, setProfileNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [savingPassword, setSavingPassword] = useState(false)
  const [passwordNotice, setPasswordNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '')
      setPhotoURL(profile.photoURL || null)
    } else if (user) {
      setDisplayName(user.displayName || '')
      setPhotoURL(user.photoURL || null)
    }
  }, [profile, user])

  const activeToken =
    token || (typeof window !== 'undefined' ? localStorage.getItem('hango_auth_token') : null)
  const email = profile?.email || user?.email || ''
  const provider = profile?.provider || 'password'
  const isSocialOnly = provider !== 'password' && provider !== 'local'

  const handleAvatarPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setProfileNotice(null)
    try {
      const dataUrl = await resizeAvatarToDataUrl(file)
      setPhotoURL(dataUrl)
    } catch (err) {
      setProfileNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể tải ảnh đại diện.',
      })
    } finally {
      e.target.value = ''
    }
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setProfileNotice(null)

    const trimmedName = displayName.trim()
    if (trimmedName.length < 2) {
      setProfileNotice({ type: 'err', text: 'Tên hiển thị phải có ít nhất 2 ký tự.' })
      return
    }
    if (!activeToken) {
      setProfileNotice({ type: 'err', text: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' })
      return
    }

    setSavingProfile(true)
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${activeToken}`,
        },
        body: JSON.stringify({
          displayName: trimmedName,
          photoURL,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Không thể lưu thông tin hồ sơ.')
      }

      if (user) {
        try {
          await updateProfile(user, { displayName: trimmedName })
        } catch {
          // Không chặn nếu Firebase Auth từ chối photoURL data URI hoặc session local
        }
      }

      await refreshProfile()
      setProfileNotice({ type: 'ok', text: 'Đã lưu ảnh đại diện và tên hiển thị mới.' })
    } catch (err) {
      setProfileNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Đã xảy ra lỗi khi lưu hồ sơ.',
      })
    } finally {
      setSavingProfile(false)
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordNotice(null)

    if (newPassword.length < 6) {
      setPasswordNotice({ type: 'err', text: 'Mật khẩu mới phải có ít nhất 6 ký tự.' })
      return
    }
    if (newPassword !== confirmPassword) {
      setPasswordNotice({ type: 'err', text: 'Xác nhận mật khẩu mới không khớp.' })
      return
    }
    if (!activeToken) {
      setPasswordNotice({ type: 'err', text: 'Phiên đăng nhập đã hết hạn.' })
      return
    }

    setSavingPassword(true)
    try {
      const hasFirebasePasswordProvider = Boolean(
        user &&
          user.email &&
          user.providerData?.some((p) => p.providerId === 'password'),
      )

      if (hasFirebasePasswordProvider && user && user.email) {
        try {
          const cred = EmailAuthProvider.credential(user.email, currentPassword)
          await reauthenticateWithCredential(user, cred)
          await updatePassword(user, newPassword)
        } catch (fbErr) {
          const msg = fbErr instanceof Error ? fbErr.message : ''
          if (msg.includes('wrong-password') || msg.includes('invalid-credential')) {
            throw new Error('Mật khẩu hiện tại không chính xác.')
          }
          if (msg.includes('requires-recent-login')) {
            throw new Error('Vui lòng đăng xuất và đăng nhập lại trước khi đổi mật khẩu.')
          }
          if (msg.includes('weak-password')) {
            throw new Error('Mật khẩu mới quá yếu. Vui lòng chọn mật khẩu mạnh hơn (ít nhất 6 ký tự).')
          }
          if (msg.includes('too-many-requests')) {
            throw new Error('Bạn đã thử quá nhiều lần. Vui lòng đợi ít phút rồi thử lại.')
          }
          if (msg.includes('network-request-failed')) {
            throw new Error('Lỗi kết nối mạng tới Firebase. Vui lòng kiểm tra Internet và thử lại.')
          }
          throw new Error('Không thể cập nhật mật khẩu trên Firebase. Vui lòng thử lại sau.')
        }
      }

      const res = await fetch('/api/user/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${activeToken}`,
        },
        body: JSON.stringify({
          action: 'change_password',
          currentPassword,
          newPassword,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Không thể đổi mật khẩu.')
      }

      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setPasswordNotice({ type: 'ok', text: 'Đổi mật khẩu thành công!' })
    } catch (err) {
      setPasswordNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể đổi mật khẩu.',
      })
    } finally {
      setSavingPassword(false)
    }
  }

  const handleSendResetEmail = async () => {
    if (!email) return
    setPasswordNotice(null)
    setSavingPassword(true)
    try {
      await sendResetPassword(email)
      setPasswordNotice({
        type: 'ok',
        text: `Đã gửi email đặt lại mật khẩu tới ${email}.`,
      })
    } catch (err) {
      setPasswordNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể gửi email đặt lại mật khẩu.',
      })
    } finally {
      setSavingPassword(false)
    }
  }

  const handleLogout = async () => {
    await logout()
    router.replace('/auth')
  }

  return (
    <AppShell>
      <RequireAuth>
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-3 py-6 md:px-8">
          {/* Tiêu đề trang Cài đặt */}
          <header className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-violet-50 text-[#6D28D9]">
                <Settings className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-xl font-black text-slate-900">Cài đặt tài khoản</h1>
                <p className="text-xs text-slate-500">
                  Quản lý ảnh đại diện, tên hiển thị, email và bảo mật tài khoản HANGO của bạn.
                </p>
              </div>
            </div>
          </header>

          {/* 1. Ảnh đại diện, Tên hiển thị, Email */}
          <section
            aria-labelledby="profile-settings-title"
            className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
          >
            <h2 id="profile-settings-title" className="flex items-center gap-2 text-base font-bold text-slate-900">
              <UserIcon className="size-4 text-[#6D28D9]" strokeWidth={1.75} aria-hidden="true" />
              Thông tin cá nhân
            </h2>

            <form onSubmit={handleSaveProfile} className="mt-5 flex flex-col gap-5">
              {/* Ảnh đại diện */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-[1.5px] border-slate-800 bg-gradient-to-br from-violet-500 to-[#7C3AED] text-xl font-black text-white shadow-sm">
                  {photoURL ? (
                    <img src={photoURL} alt={displayName || 'Ảnh đại diện'} className="size-full object-cover" />
                  ) : (
                    getInitials(displayName || email || 'HG')
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-xs font-semibold text-slate-700">Ảnh đại diện</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl border-[1.5px] border-slate-800 bg-white px-3 text-xs font-bold text-slate-800 shadow-[0_2px_0_rgba(15,23,42,0.08)] transition hover:bg-slate-50"
                    >
                      <Camera className="size-3.5" strokeWidth={1.75} />
                      <span>Chọn ảnh mới</span>
                    </button>
                    {photoURL && (
                      <button
                        type="button"
                        onClick={() => setPhotoURL(null)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl border-[1.5px] border-slate-800 bg-rose-50 px-3 text-xs font-bold text-rose-700 shadow-[0_2px_0_rgba(15,23,42,0.08)] transition hover:bg-rose-100"
                      >
                        <Trash2 className="size-3.5" strokeWidth={1.75} />
                        <span>Xóa ảnh</span>
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500">Hỗ trợ PNG, JPG, WEBP. Tự động căn vuông.</p>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleAvatarPick}
                  className="sr-only"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Tên hiển thị */}
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-slate-700">Tên hiển thị</span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Nhập tên hiển thị..."
                    className="h-10 rounded-xl border-[1.5px] border-slate-800 bg-white px-3.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                  />
                </label>

                {/* Email */}
                <label className="flex flex-col gap-1.5">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <Mail className="size-3.5 text-slate-500" strokeWidth={1.75} />
                    Email
                  </span>
                  <input
                    type="email"
                    readOnly
                    value={email}
                    className="h-10 cursor-not-allowed rounded-xl border-[1.5px] border-slate-300 bg-slate-100 px-3.5 text-sm font-medium text-slate-600 focus:outline-none"
                  />
                </label>
              </div>

              {profileNotice && (
                <p
                  role="status"
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                    profileNotice.type === 'ok'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-rose-300 bg-rose-50 text-rose-800'
                  }`}
                >
                  {profileNotice.type === 'ok' && <CheckCircle2 className="size-4 shrink-0" strokeWidth={1.75} />}
                  {profileNotice.text}
                </p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border-[1.5px] border-slate-800 bg-[#7C3AED] px-5 text-xs font-bold text-white shadow-[0_2px_0_rgba(15,23,42,0.12)] transition hover:bg-[#6D28D9] disabled:opacity-50"
                >
                  <Save className="size-4" strokeWidth={1.75} />
                  <span>{savingProfile ? 'Đang lưu...' : 'Lưu thông tin'}</span>
                </button>
              </div>
            </form>
          </section>

          {/* 2. Đổi mật khẩu */}
          <section
            aria-labelledby="password-settings-title"
            className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
          >
            <h2 id="password-settings-title" className="flex items-center gap-2 text-base font-bold text-slate-900">
              <KeyRound className="size-4 text-[#6D28D9]" strokeWidth={1.75} aria-hidden="true" />
              Đổi mật khẩu
            </h2>

            {isSocialOnly ? (
              <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                <p>
                  Tài khoản của bạn đang đăng nhập qua <strong>{provider}</strong>. Bạn có thể gửi email đặt lại mật khẩu nếu muốn đăng nhập thêm bằng email/mật khẩu.
                </p>
                {passwordNotice && (
                  <p
                    role="status"
                    className={`rounded-lg border px-3 py-2 font-semibold ${
                      passwordNotice.type === 'ok'
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-rose-300 bg-rose-50 text-rose-800'
                    }`}
                  >
                    {passwordNotice.text}
                  </p>
                )}
                <div>
                  <button
                    type="button"
                    disabled={savingPassword || !email}
                    onClick={handleSendResetEmail}
                    className="inline-flex h-9 items-center gap-2 rounded-xl border-[1.5px] border-slate-800 bg-white px-4 text-xs font-bold text-slate-800 shadow-[0_2px_0_rgba(15,23,42,0.08)] hover:bg-slate-100 disabled:opacity-50"
                  >
                    <Mail className="size-3.5" strokeWidth={1.75} />
                    <span>Gửi email đặt lại mật khẩu</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleChangePassword} className="mt-4 flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-slate-700">Mật khẩu hiện tại</span>
                    <input
                      type="password"
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••"
                      className="h-10 rounded-xl border-[1.5px] border-slate-800 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-slate-700">Mật khẩu mới</span>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Tối thiểu 6 ký tự"
                      className="h-10 rounded-xl border-[1.5px] border-slate-800 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-slate-700">Xác nhận mật khẩu mới</span>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Nhập lại mật khẩu mới"
                      className="h-10 rounded-xl border-[1.5px] border-slate-800 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </label>
                </div>

                {passwordNotice && (
                  <p
                    role="status"
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                      passwordNotice.type === 'ok'
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-rose-300 bg-rose-50 text-rose-800'
                    }`}
                  >
                    {passwordNotice.type === 'ok' && <CheckCircle2 className="size-4 shrink-0" strokeWidth={1.75} />}
                    {passwordNotice.text}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingPassword}
                    className="inline-flex h-10 items-center gap-2 rounded-xl border-[1.5px] border-slate-800 bg-white px-5 text-xs font-bold text-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.08)] transition hover:bg-slate-50 disabled:opacity-50"
                  >
                    <KeyRound className="size-4" strokeWidth={1.75} />
                    <span>{savingPassword ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}</span>
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* 3. Đăng xuất */}
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Phiên đăng nhập</h2>
              <p className="text-xs text-slate-500">Đăng xuất khỏi tài khoản hiện tại trên thiết bị này.</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-2 rounded-xl border-[1.5px] border-slate-800 bg-rose-50 px-5 text-xs font-bold text-rose-700 shadow-[0_2px_0_rgba(15,23,42,0.08)] transition hover:bg-rose-600 hover:text-white"
            >
              <LogOut className="size-4" strokeWidth={1.75} />
              <span>Đăng xuất</span>
            </button>
          </section>
        </div>
      </RequireAuth>
    </AppShell>
  )
}
