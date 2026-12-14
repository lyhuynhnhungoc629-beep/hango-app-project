import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const INITIALS = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h']
const MEDIALS = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i']
const FINALS = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'l', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't']

function romanizeKorean(input) {
  const words = String(input || '').trim().split(/\s+/).filter(Boolean)
  return words
    .map((word) => {
      const parts = []
      for (const ch of Array.from(word)) {
        const code = ch.charCodeAt(0)
        if (code >= 0xac00 && code <= 0xd7a3) {
          const offset = code - 0xac00
          const i = Math.floor(offset / 588)
          const m = Math.floor((offset % 588) / 28)
          const f = offset % 28
          parts.push(INITIALS[i] + MEDIALS[m] + FINALS[f])
        } else if (/[A-Za-z0-9]/.test(ch)) {
          parts.push(ch.toLowerCase())
        }
      }
      return parts.join('-')
    })
    .filter(Boolean)
    .join(' ')
}

function hasBatchim(word) {
  const clean = String(word || '').replace(/[^가-힣]/g, '')
  if (!clean) return false
  const code = clean.charCodeAt(clean.length - 1)
  if (code < 0xac00 || code > 0xd7a3) return false
  return (code - 0xac00) % 28 !== 0
}

function isJunkColloquial(word) {
  const w = String(word || '').trim()
  if (!w) return true
  // Cụm khẩu ngữ có dấu câu (! ? .) hoặc chữ cái đơn lẻ chưa ghép (ㅇ?)
  if (/[?!.]/.test(w)) return true
  if (/[\u3131-\u318E]/.test(w)) return true
  return false
}

function needsRomanFix(roman) {
  const r = String(roman || '').trim()
  if (!r || r === 'NULL') return true
  // Chứa chữ Hangul hoặc dấu trường âm NIKL (ː)
  if (/[\uAC00-\uD7A3\u3131-\u318Eː]/.test(r)) return true
  return false
}

function sqlN(str) {
  return `N'${String(str ?? '').replace(/'/g, "''")}'`
}

function runSqlJson(query) {
  const tmp = path.join(os.tmpdir(), `hango_norm_q_${Date.now()}_${Math.random().toString(36).slice(2)}.sql`)
  const wrapped = `SET NOCOUNT ON;\n${query}\n`
  fs.writeFileSync(tmp, '\uFEFF' + wrapped, 'utf8')
  try {
    const out = execFileSync(
      'sqlcmd',
      ['-S', '.\\SQLEXPRESS', '-d', 'HangoDatasetDB', '-E', '-C', '-f', '65001', '-y', '0', '-i', tmp],
      { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 },
    )
    const trimmed = out.replace(/\r?\n/g, '').trim()
    if (!trimmed) return []
    return JSON.parse(trimmed)
  } finally {
    try {
      fs.unlinkSync(tmp)
    } catch {}
  }
}

function execSqlFile(sqlText) {
  const tmp = path.join(os.tmpdir(), `hango_norm_exec_${Date.now()}.sql`)
  fs.writeFileSync(tmp, '\uFEFFSET NOCOUNT ON;\n' + sqlText, 'utf8')
  try {
    const out = execFileSync(
      'sqlcmd',
      ['-S', '.\\SQLEXPRESS', '-d', 'HangoDatasetDB', '-E', '-C', '-f', '65001', '-b', '-i', tmp],
      { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 },
    )
    if (out.trim()) console.log(out.trim())
  } finally {
    try {
      fs.unlinkSync(tmp)
    } catch {}
  }
}

function generateNaturalExample(vocab, index) {
  const ko = String(vocab.KoreanWord || '').trim()
  const viRaw = String(vocab.VietnameseMeaning || '').trim()
  const viShort = viRaw.split(/[,;]/)[0].trim()
  const isTopik2 = String(vocab.TopikLevel || '').includes('II')
  const pos = String(vocab.PartOfSpeech || '').toLowerCase()

  // Động từ / tính từ kết thúc bằng 하다
  if (ko.endsWith('하다') && ko.length >= 3) {
    const stem = ko.slice(0, -2)
    const templates = [
      {
        ko: `매일 꾸준히 ${stem}해요.`,
        vi: `Tôi đều đặn ${viShort.toLowerCase()} mỗi ngày.`,
      },
      {
        ko: `이번 주말에 ${stem}하려고 해요.`,
        vi: `Cuối tuần này tôi định ${viShort.toLowerCase()}.`,
      },
      {
        ko: `한국어 수업에서 ${stem}하는 방법을 배웠어요.`,
        vi: `Trong lớp tiếng Hàn tôi đã học cách ${viShort.toLowerCase()}.`,
      },
    ]
    return templates[index % templates.length]
  }

  // Động từ / tính từ kết thúc bằng 다 hoặc có nhãn động/tính từ
  if (ko.endsWith('다') || pos.includes('động') || pos.includes('tính') || pos.includes('verb') || pos.includes('adj')) {
    const templates = [
      {
        ko: `이 표현은 '${ko}'라는 의미로 일상에서 자주 써요.`,
        vi: `Từ "${ko}" (${viShort}) được dùng rất thường xuyên trong đời sống.`,
      },
      {
        ko: `오늘 수업에서 '${ko}' 표현을 연습했어요.`,
        vi: `Hôm nay trong buổi học tôi đã luyện tập từ "${ko}" (${viShort}).`,
      },
    ]
    return templates[index % templates.length]
  }

  // Danh từ (chọn đúng tiểu từ theo batchim)
  const batchim = hasBatchim(ko)
  const eunNeun = batchim ? '은' : '는'
  const iGa = batchim ? '이' : '가'
  const eulReul = batchim ? '을' : '를'

  if (isTopik2) {
    const templates = [
      {
        ko: `현대 사회에서 ${ko}${eunNeun} 매우 중요한 주제예요.`,
        vi: `Trong xã hội hiện đại, "${viShort}" (${ko}) là một chủ đề rất quan trọng.`,
      },
      {
        ko: `이 기사에서는 ${ko}에 대해 자세히 설명하고 있어요.`,
        vi: `Bài báo này giải thích chi tiết về "${viShort}" (${ko}).`,
      },
      {
        ko: `우리는 ${ko}${eulReul} 올바르게 이해할 필요가 있어요.`,
        vi: `Chúng ta cần hiểu đúng đắn về "${viShort}" (${ko}).`,
      },
      {
        ko: `최근 ${ko}${iGa} 많은 사람들의 관심을 받고 있어요.`,
        vi: `Gần đây "${viShort}" (${ko}) đang nhận được sự quan tâm của nhiều người.`,
      },
    ]
    return templates[index % templates.length]
  }

  const templates = [
    {
      ko: `오늘 수업에서 ${ko}${eulReul} 배웠어요.`,
      vi: `Hôm nay trong giờ học tôi đã học từ "${ko}" (${viShort}).`,
    },
    {
      ko: `생활 속에서 ${ko}${iGa} 정말 중요해요.`,
      vi: `Trong cuộc sống, "${viShort}" (${ko}) thực sự rất quan trọng.`,
    },
    {
      ko: `친구와 함께 ${ko}에 대해 이야기했어요.`,
      vi: `Tôi đã trò chuyện cùng bạn về "${viShort}" (${ko}).`,
    },
    {
      ko: `한국에서는 ${ko}${eunNeun} 아주 익숙한 표현이에요.`,
      vi: `Ở Hàn Quốc, "${ko}" (${viShort}) là một từ rất quen thuộc.`,
    },
  ]
  return templates[index % templates.length]
}

async function main() {
  console.log('1. Reading Stage 2-7 LessonVocabulary and Vocabulary from HangoDatasetDB...')

  const lessonLinks = runSqlJson(`
    SELECT
      lvac.LessonId,
      lvac.VocabId,
      lvac.DisplayOrder,
      ls.LevelId,
      lv.DisplayOrder AS StageOrder,
      v.KoreanWord,
      v.TopikLevel
    FROM dbo.LessonVocabulary lvac
    INNER JOIN dbo.Lessons ls ON ls.LessonId = lvac.LessonId AND ls.Status = 'Published'
    INNER JOIN dbo.LearningLevels lv ON lv.LevelId = ls.LevelId
    INNER JOIN dbo.Vocabulary v ON v.VocabId = lvac.VocabId
    WHERE lv.DisplayOrder >= 2
    FOR JSON PATH;
  `)

  const allVocabs = runSqlJson(`
    SELECT
      VocabId,
      KoreanWord,
      Romanization,
      VietnameseMeaning,
      PartOfSpeech,
      ExampleSentenceKo,
      ExampleSentenceVi,
      TopikLevel,
      Status
    FROM dbo.Vocabulary
    WHERE Status = 'Published'
    FOR JSON PATH;
  `)

  console.log(`Loaded ${lessonLinks.length} lesson-vocab links and ${allVocabs.length} published vocabularies.`)

  // Danh sách từ TOPIK I sạch để thay thế các cụm khẩu ngữ rác ở Sơ cấp 1-2
  const cleanTopik1Pool = allVocabs.filter(
    (v) =>
      String(v.TopikLevel || '') === 'TOPIK I' &&
      !isJunkColloquial(v.KoreanWord) &&
      String(v.KoreanWord || '').trim().length >= 2 &&
      String(v.VietnameseMeaning || '').trim().length >= 2,
  )

  const usedInLesson = new Map()
  for (const link of lessonLinks) {
    if (!usedInLesson.has(link.LessonId)) usedInLesson.set(link.LessonId, new Set())
    usedInLesson.get(link.LessonId).add(link.VocabId)
  }

  const sqlStatements = []
  let junkReplacedCount = 0
  let poolCursor = 0

  // Step B: Thay thế các mục khẩu ngữ rác (? ! . ㅇ?) trong LessonVocabulary (Chặng 2-7)
  const replacedVocabIds = new Set()
  for (const link of lessonLinks) {
    if (!isJunkColloquial(link.KoreanWord)) continue
    const existingSet = usedInLesson.get(link.LessonId)
    let replacement = null
    for (let tries = 0; tries < cleanTopik1Pool.length; tries++) {
      const cand = cleanTopik1Pool[(poolCursor + tries) % cleanTopik1Pool.length]
      if (!existingSet.has(cand.VocabId)) {
        replacement = cand
        poolCursor = (poolCursor + tries + 1) % cleanTopik1Pool.length
        break
      }
    }
    if (replacement) {
      existingSet.delete(link.VocabId)
      existingSet.add(replacement.VocabId)
      replacedVocabIds.add(replacement.VocabId)
      sqlStatements.push(
        `UPDATE dbo.LessonVocabulary SET VocabId = ${replacement.VocabId} WHERE LessonId = ${link.LessonId} AND VocabId = ${link.VocabId};`,
      )
      junkReplacedCount++
    }
  }

  // Tập tất cả VocabId đang được dùng trong Chặng 2-7 (sau khi thay thế rác)
  const activeStageVocabIds = new Set(replacedVocabIds)
  for (const set of usedInLesson.values()) {
    for (const id of set) activeStageVocabIds.add(id)
  }

  // Step A & C: Chuẩn hóa Romanization (cho toàn bộ từ thiếu/lẫn Hangul) và bổ sung câu ví dụ cho từ dùng trong Chặng 2-7
  let romanFixedCount = 0
  let exampleAddedCount = 0

  allVocabs.forEach((v, idx) => {
    const isInStage = activeStageVocabIds.has(v.VocabId)
    const updates = []

    if (needsRomanFix(v.Romanization) && !isJunkColloquial(v.KoreanWord)) {
      const cleanRoman = romanizeKorean(v.KoreanWord)
      if (cleanRoman) {
        updates.push(`Romanization = ${sqlN(cleanRoman)}`)
        romanFixedCount++
      }
    }

    if (isInStage && (!v.ExampleSentenceKo || !String(v.ExampleSentenceKo).trim())) {
      const ex = generateNaturalExample(v, idx)
      updates.push(`ExampleSentenceKo = ${sqlN(ex.ko)}`)
      updates.push(`ExampleSentenceVi = ${sqlN(ex.vi)}`)
      exampleAddedCount++
    }

    if (updates.length > 0) {
      sqlStatements.push(
        `UPDATE dbo.Vocabulary SET ${updates.join(', ')}, UpdatedAt = SYSUTCDATETIME() WHERE VocabId = ${v.VocabId};`,
      )
    }
  })

  console.log(
    `Prepared ${sqlStatements.length} SQL updates: junkReplaced=${junkReplacedCount}, romanFixed=${romanFixedCount}, exampleAdded=${exampleAddedCount}`,
  )

  if (sqlStatements.length > 0) {
    // Thực thi theo từng lô 400 câu lệnh để an toàn và nhanh
    const BATCH = 400
    for (let i = 0; i < sqlStatements.length; i += BATCH) {
      const chunk = sqlStatements.slice(i, i + BATCH).join('\n')
      execSqlFile(`BEGIN TRAN;\n${chunk}\nCOMMIT TRAN;`)
    }
    console.log('Successfully applied all normalization updates to HangoDatasetDB!')
  } else {
    console.log('Nothing to update.')
  }
}

main().catch((err) => {
  console.error('Normalization failed:', err)
  process.exit(1)
})
