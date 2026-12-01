'use client'

import { useRef, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileJson,
  Loader2,
  Trash2,
  Upload,
} from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { cn } from '@/lib/utils'

interface ParsedVocabRow {
  koreanWord: string
  romanization: string
  vietnameseMeaning: string
  partOfSpeech: string
  topikLevel: string
  exampleSentenceKo: string
  exampleSentenceVi: string
}

type ImportMode = 'vocab_csv' | 'topik_json'

function parseCsvLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += ch
    }
  }
  result.push(current.trim())
  return result
}

function parseVocabCsv(text: string): ParsedVocabRow[] {
  const lines = text
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
  if (lines.length === 0) return []

  const firstCols = parseCsvLine(lines[0]).map((c) => c.toLowerCase())
  const hasHeader =
    firstCols.some((c) => c.includes('korean') || c.includes('han') || c.includes('nghia') || c.includes('meaning'))
  const startIdx = hasHeader ? 1 : 0

  const rows: ParsedVocabRow[] = []
  for (let i = startIdx; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i])
    const koreanWord = (cols[0] || '').trim()
    const romanization = (cols[1] || '').trim()
    const vietnameseMeaning = (cols[2] || '').trim()
    if (!koreanWord || !vietnameseMeaning) continue
    rows.push({
      koreanWord,
      romanization,
      vietnameseMeaning,
      partOfSpeech: (cols[3] || 'Danh từ').trim(),
      topikLevel: (cols[4] || 'TOPIK I - Cấp 1').trim(),
      exampleSentenceKo: (cols[5] || '').trim(),
      exampleSentenceVi: (cols[6] || '').trim(),
    })
  }
  return rows
}

export function DataImportPanel() {
  const { token } = useAuth()
  const [mode, setMode] = useState<ImportMode>('vocab_csv')
  const [dragging, setDragging] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const [vocabRows, setVocabRows] = useState<ParsedVocabRow[]>([])
  const [topikExamsPayload, setTopikExamsPayload] = useState<unknown[]>([])
  const [parseError, setParseError] = useState<string | null>(null)
  const [importing, setImporting] = useState(false)
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null)
  const [report, setReport] = useState<{
    successCount: number
    failedCount: number
    errors: string[]
  } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const resetState = () => {
    setFileName(null)
    setVocabRows([])
    setTopikExamsPayload([])
    setParseError(null)
    setProgress(null)
    setReport(null)
  }

  const handleFile = async (file: File) => {
    resetState()
    setFileName(file.name)
    try {
      const content = await file.text()
      if (mode === 'vocab_csv') {
        const parsed = parseVocabCsv(content)
        if (parsed.length === 0) {
          setParseError('Không tìm thấy dòng từ vựng hợp lệ nào trong file CSV (cần ít nhất cột Từ tiếng Hàn và Nghĩa tiếng Việt).')
          return
        }
        setVocabRows(parsed)
      } else {
        const json = JSON.parse(content)
        const list = Array.isArray(json) ? json : Array.isArray(json.exams) ? json.exams : [json]
        if (list.length === 0) {
          setParseError('File JSON không chứa đề thi TOPIK hợp lệ.')
          return
        }
        setTopikExamsPayload(list)
      }
    } catch (err) {
      setParseError(`Không thể đọc file: ${(err as Error).message}`)
    }
  }

  const downloadVocabTemplate = () => {
    const csv = [
      'koreanWord,romanization,vietnameseMeaning,partOfSpeech,topikLevel,exampleSentenceKo,exampleSentenceVi',
      '도서관,do-seo-gwan,Thư viện,Danh từ,TOPIK I - Cấp 1,도서관에서 한국어를 공부해요.,Tôi học tiếng Hàn ở thư viện.',
      '지하철,ji-ha-cheol,Tàu điện ngầm,Danh từ,TOPIK I - Cấp 1,지하철을 타고 학교에 가요.,Tôi đi học bằng tàu điện ngầm.',
    ].join('\n')
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'hango-vocab-template.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadTopikTemplate = () => {
    const sample = {
      exams: [
        {
          title: 'Đề thi thử TOPIK I - Mẫu Import',
          description: 'Đề thi mẫu import hàng loạt từ JSON',
          level: 'TOPIK I',
          durationMinutes: 60,
          maxListenCount: 2,
          isActive: true,
          questions: [
            {
              questionNumber: 1,
              type: 'reading',
              prompt: '빈칸에 알맞은 것을 고르십시오. 저는 매일 아침 ___을 마셔요.',
              options: ['커피', '책상', '가방', '창문'],
              correctIndex: 0,
              explanation: '커피 (cà phê) là đồ uống phù hợp với động từ 마시다 (uống).',
            },
          ],
        },
      ],
    }
    const blob = new Blob([JSON.stringify(sample, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'hango-topik-template.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = async () => {
    if (!token) return
    setImporting(true)
    setReport(null)

    if (mode === 'vocab_csv' && vocabRows.length > 0) {
      let successCount = 0
      const errors: string[] = []
      setProgress({ done: 0, total: vocabRows.length })

      for (let i = 0; i < vocabRows.length; i++) {
        const row = vocabRows[i]
        try {
          const res = await fetch('/api/vocabularies', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(row),
          })
          const json = await res.json()
          if (res.ok && json.success) {
            successCount++
          } else {
            errors.push(`Dòng ${i + 1} (${row.koreanWord}): ${json.error || 'Lỗi không xác định'}`)
          }
        } catch {
          errors.push(`Dòng ${i + 1} (${row.koreanWord}): Lỗi kết nối API`)
        }
        setProgress({ done: i + 1, total: vocabRows.length })
      }

      setReport({
        successCount,
        failedCount: errors.length,
        errors,
      })
      setImporting(false)
      return
    }

    if (mode === 'topik_json' && topikExamsPayload.length > 0) {
      setProgress({ done: 0, total: topikExamsPayload.length })
      try {
        const res = await fetch('/api/topik/exams', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            action: 'import',
            exams: topikExamsPayload,
          }),
        })
        const json = await res.json()
        setProgress({ done: topikExamsPayload.length, total: topikExamsPayload.length })
        if (res.ok && json.success) {
          setReport({
            successCount: json.imported?.length ?? topikExamsPayload.length,
            failedCount: 0,
            errors: [],
          })
        } else {
          setReport({
            successCount: 0,
            failedCount: topikExamsPayload.length,
            errors: [json.error || 'Import đề thi TOPIK thất bại.'],
          })
        }
      } catch {
        setReport({
          successCount: 0,
          failedCount: topikExamsPayload.length,
          errors: ['Lỗi kết nối API /api/topik/exams.'],
        })
      } finally {
        setImporting(false)
      }
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-emerald-600 text-white">
              <Upload className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-black text-slate-900">
                Import Dữ liệu hàng loạt (CSV / JSON)
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Nạp hàng loạt từ vựng tiếng Hàn (file CSV xuất từ Excel) hoặc bộ đề thi thử TOPIK (file JSON) trực tiếp vào hệ thống.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMode('vocab_csv')
                resetState()
              }}
              className={cn(
                'inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition',
                mode === 'vocab_csv'
                  ? 'border-slate-900 bg-[#2563EB] text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
              )}
            >
              <FileSpreadsheet className="size-4" />
              Import Từ vựng (CSV)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('topik_json')
                resetState()
              }}
              className={cn(
                'inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition',
                mode === 'topik_json'
                  ? 'border-slate-900 bg-[#7C3AED] text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
              )}
            >
              <FileJson className="size-4" />
              Import Đề thi TOPIK (JSON)
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
          <span className="font-semibold text-slate-700">
            {mode === 'vocab_csv'
              ? 'Định dạng CSV: koreanWord, romanization, vietnameseMeaning, partOfSpeech, topikLevel, exampleSentenceKo, exampleSentenceVi'
              : 'Định dạng JSON: mảng đề thi hoặc { "exams": [...] } theo chuẩn TopikExam.'}
          </span>
          <button
            type="button"
            onClick={mode === 'vocab_csv' ? downloadVocabTemplate : downloadTopikTemplate}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-bold text-slate-800 hover:bg-slate-100"
          >
            <Download className="size-3.5" />
            Tải file mẫu ({mode === 'vocab_csv' ? 'CSV' : 'JSON'})
          </button>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            const f = e.dataTransfer.files[0]
            if (f) void handleFile(f)
          }}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            'mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition',
            dragging
              ? 'border-[#2563EB] bg-blue-50'
              : 'border-slate-300 bg-slate-50/50 hover:border-slate-500 hover:bg-slate-50',
          )}
        >
          <span className="flex size-12 items-center justify-center rounded-2xl border border-slate-300 bg-white text-[#2563EB] shadow-sm">
            <Upload className="size-6" />
          </span>
          <p className="mt-3 text-sm font-bold text-slate-900">
            {fileName ? `Đã chọn: ${fileName}` : 'Kéo thả file vào đây hoặc bấm để chọn file'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {mode === 'vocab_csv' ? 'Hỗ trợ file .csv (UTF-8)' : 'Hỗ trợ file .json'}
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept={mode === 'vocab_csv' ? '.csv' : '.json'}
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void handleFile(f)
              e.target.value = ''
            }}
          />
        </div>

        {parseError && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-400 bg-red-50 p-3.5 text-xs font-semibold text-red-900">
            <AlertCircle className="size-4 shrink-0" />
            {parseError}
          </div>
        )}

        {progress && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Tiến độ nạp dữ liệu</span>
              <span>
                {progress.done}/{progress.total}
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-emerald-600 transition-all"
                style={{ width: `${Math.round((progress.done / Math.max(1, progress.total)) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {report && (
          <div
            className={cn(
              'mt-4 rounded-xl border p-4 text-xs',
              report.failedCount === 0
                ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                : 'border-amber-400 bg-amber-50 text-amber-950',
            )}
          >
            <p className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="size-4 shrink-0" />
              Hoàn tất import: {report.successCount} thành công, {report.failedCount} lỗi.
            </p>
            {report.errors.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[11px]">
                {report.errors.slice(0, 10).map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      {/* Preview bảng dữ liệu trước khi Import */}
      {mode === 'vocab_csv' && vocabRows.length > 0 && (
        <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-black text-slate-900">
              Xem trước dữ liệu ({vocabRows.length} từ vựng)
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetState}
                disabled={importing}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <Trash2 className="size-3.5" />
                Xóa danh sách
              </button>
              <button
                type="button"
                onClick={() => void handleImport()}
                disabled={importing}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-900 bg-emerald-600 px-4 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                {importing ? <Loader2 className="size-3.5 animate-spin" /> : <Upload className="size-3.5" />}
                {importing ? 'Đang import...' : `Import ${vocabRows.length} từ vào hệ thống`}
              </button>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-[11px] font-bold uppercase text-slate-600">
                <tr>
                  <th className="px-3 py-2.5">#</th>
                  <th className="px-3 py-2.5">Tiếng Hàn</th>
                  <th className="px-3 py-2.5">Phiên âm</th>
                  <th className="px-3 py-2.5">Nghĩa tiếng Việt</th>
                  <th className="px-3 py-2.5">Từ loại</th>
                  <th className="px-3 py-2.5">Cấp độ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {vocabRows.slice(0, 50).map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2 text-slate-500">{idx + 1}</td>
                    <td className="px-3 py-2 font-bold text-slate-900">{row.koreanWord}</td>
                    <td className="px-3 py-2 text-slate-600">{row.romanization || '—'}</td>
                    <td className="px-3 py-2 font-medium text-slate-800">{row.vietnameseMeaning}</td>
                    <td className="px-3 py-2 text-slate-600">{row.partOfSpeech}</td>
                    <td className="px-3 py-2 text-slate-600">{row.topikLevel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {vocabRows.length > 50 && (
            <p className="mt-2 text-[11px] text-slate-500">
              Đang hiển thị 50/{vocabRows.length} dòng đầu tiên.
            </p>
          )}
        </section>
      )}

      {mode === 'topik_json' && topikExamsPayload.length > 0 && (
        <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-black text-slate-900">
              Sẵn sàng import {topikExamsPayload.length} đề thi TOPIK
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetState}
                disabled={importing}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <Trash2 className="size-3.5" />
                Hủy
              </button>
              <button
                type="button"
                onClick={() => void handleImport()}
                disabled={importing}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-900 bg-[#7C3AED] px-4 text-xs font-bold text-white hover:bg-[#6D28D9] disabled:opacity-50"
              >
                {importing ? <Loader2 className="size-3.5 animate-spin" /> : <Upload className="size-3.5" />}
                {importing ? 'Đang import...' : `Import ${topikExamsPayload.length} đề thi`}
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
