'use client'

import { CloudRain, Coffee, Music, Sparkles, Volume2, VolumeX, type LucideIcon } from 'lucide-react'
import { usePomodoro, type SoundId } from '@/lib/pomodoro-context'
import { cn } from '@/lib/utils'

const SOUND_ICONS: Record<SoundId, LucideIcon> = {
  rain: CloudRain,
  cafe: Coffee,
  lofi: Music,
}

export function SoundMixer() {
  const { sounds, activeSoundCount, toggleSound, setSoundVolume, muteAllSounds } = usePomodoro()

  return (
    <section
      aria-labelledby="mixer-title"
      className="flex flex-col rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="mixer-title" className="text-base font-extrabold text-slate-900">
          Âm thanh môi trường
        </h2>
        {activeSoundCount > 0 ? (
          <button
            type="button"
            onClick={muteAllSounds}
            className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200 transition cursor-pointer"
          >
            <VolumeX className="size-3.5" />
            Tắt hết ({activeSoundCount})
          </button>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700">
            <Sparkles className="size-3.5 text-violet-600" /> Thu âm tự nhiên
          </span>
        )}
      </div>

      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
        Bật kết hợp âm thanh nền để tập trung hơn. Âm thanh vẫn tiếp tục phát khi bạn chuyển sang Lộ trình học.
      </p>

      <ul className="mt-5 flex flex-1 flex-col gap-3.5">
        {sounds.map(({ id, label, sublabel, on, volume }) => {
          const Icon = SOUND_ICONS[id]
          const fillColor = on ? '#2563EB' : '#64748B'
          const trackColor = on ? '#BFDBFE' : '#CBD5E1'

          return (
            <li
              key={id}
              className={cn(
                'rounded-xl border-[1.5px] p-4 transition-all',
                on
                  ? 'border-blue-500 bg-blue-50/70 shadow-sm'
                  : 'border-slate-300 bg-slate-50/70 hover:border-slate-400',
              )}
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'flex size-11 shrink-0 items-center justify-center rounded-xl border transition-colors',
                    on
                      ? 'border-blue-700 bg-[#2563EB] text-white shadow-sm'
                      : 'border-slate-300 bg-white text-slate-600',
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold text-slate-900">{label}</span>
                  <span className="block truncate text-xs text-slate-600">{sublabel}</span>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`Bật ${label}`}
                  onClick={() => toggleSound(id)}
                  style={{
                    backgroundColor: on ? '#2563EB' : '#CBD5E1',
                    borderColor: on ? '#1D4ED8' : '#94A3B8',
                  }}
                  className="relative h-7 w-12 shrink-0 cursor-pointer rounded-full border transition-colors"
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      left: on ? 22 : 2,
                      top: 2,
                      backgroundColor: '#FFFFFF',
                    }}
                    className="absolute rounded-full border border-slate-300 shadow transition-all"
                  />
                </button>
              </div>

              <div className="mt-4 flex items-center gap-3">
                {on ? (
                  <Volume2 className="size-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                ) : (
                  <VolumeX className="size-4 shrink-0 text-slate-500" aria-hidden="true" />
                )}

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={volume}
                  aria-label={`Âm lượng ${label}`}
                  onChange={(e) => setSoundVolume(id, Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, ${fillColor} 0%, ${fillColor} ${volume}%, ${trackColor} ${volume}%, ${trackColor} 100%)`,
                  }}
                  className={cn(
                    'h-2.5 flex-1 cursor-pointer appearance-none rounded-full border border-slate-400/60 outline-none transition-opacity',
                    '[&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md',
                    on
                      ? '[&::-webkit-slider-thumb]:bg-[#2563EB]'
                      : '[&::-webkit-slider-thumb]:bg-slate-600',
                    '[&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-md',
                    on
                      ? '[&::-moz-range-thumb]:bg-[#2563EB]'
                      : '[&::-moz-range-thumb]:bg-slate-600',
                  )}
                />

                <span
                  className={cn(
                    'w-10 rounded-md border px-1.5 py-0.5 text-center font-mono text-xs font-extrabold tabular-nums',
                    on
                      ? 'border-blue-300 bg-white text-blue-700'
                      : 'border-slate-300 bg-white text-slate-700',
                  )}
                >
                  {volume}%
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
