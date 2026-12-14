import fs from 'fs'
import path from 'path'
import { execFileSync } from 'child_process'

const SERVER = process.env.SQL_SERVER_HOST || '.\\SQLEXPRESS'
const DB = process.env.SQL_SERVER_DB || 'HangoDatasetDB'
const TARGET_QUESTIONS = 10

function esc(val) {
  if (val === null || val === undefined) return 'NULL'
  return `N'${String(val).replace(/'/g, "''")}'`
}

function querySqlRows(sqlText, cols) {
  const out = execFileSync(
    'sqlcmd',
    ['-S', SERVER, '-d', DB, '-E', '-C', '-f', '65001', '-h', '-1', '-W', '-s', '|', '-Q', `SET NOCOUNT ON; ${sqlText}`],
    { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 },
  )
  return out
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && l.includes('|'))
    .map((line) => {
      const parts = line.split('|')
      const obj = {}
      cols.forEach((c, idx) => {
        obj[c] = parts[idx] ?? ''
      })
      return obj
    })
}

function pickDistractors(pool, correctText, count = 3) {
  const unique = Array.from(new Set(pool.filter((x) => x && x !== correctText)))
  const out = []
  let idx = 0
  while (out.length < count && idx < unique.length) {
    out.push(unique[idx++])
  }
  const fallbacks = ['Không có đáp án đúng', 'Khác với nghĩa trên', 'Cách dùng khác']
  let f = 0
  while (out.length < count) {
    out.push(fallbacks[f++ % fallbacks.length])
  }
  return out
}

function buildOptions(correctText, distractors, seed) {
  const all = [
    { text: correctText, isCorrect: true },
    ...distractors.slice(0, 3).map((t) => ({ text: t, isCorrect: false })),
  ]
  // Deterministic shuffle by seed
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.abs(seed * 31 + i * 17) % (i + 1)
    ;[all[i], all[j]] = [all[j], all[i]]
  }
  const labels = ['A', 'B', 'C', 'D']
  return all.map((o, idx) => ({
    label: labels[idx],
    text: o.text,
    isCorrect: o.isCorrect ? 1 : 0,
    order: idx + 1,
  }))
}

async function main() {
  // Xóa các câu hỏi AUTO10_ cũ (nếu có) trước khi sinh lại bằng UTF-8 chuẩn (-f 65001)
  execFileSync(
    'sqlcmd',
    [
      '-S', SERVER, '-d', DB, '-E', '-C', '-f', '65001',
      '-Q',
      "SET NOCOUNT ON; DELETE FROM dbo.QuestionAnswers WHERE QuestionId IN (SELECT QuestionId FROM dbo.Questions WHERE QuestionCode LIKE 'AUTO10_%'); DELETE FROM dbo.QuestionOptions WHERE QuestionId IN (SELECT QuestionId FROM dbo.Questions WHERE QuestionCode LIKE 'AUTO10_%'); DELETE FROM dbo.Questions WHERE QuestionCode LIKE 'AUTO10_%';",
    ],
    { encoding: 'utf8', stdio: 'inherit' },
  )

  const exercises = querySqlRows(
    `SELECT e.ExerciseId, e.LessonId, l.LevelId, l.LessonNumber,
            REPLACE(ISNULL(l.Title,''), '|', ' ') AS LessonTitle,
            COUNT(q.QuestionId) AS QCount,
            ISNULL(MAX(q.DisplayOrder), 0) AS MaxOrder
     FROM dbo.Exercises e
     JOIN dbo.Lessons l ON l.LessonId = e.LessonId
     LEFT JOIN dbo.Questions q ON q.ExerciseId = e.ExerciseId AND q.Status = 'Published'
     WHERE e.Status = 'Published' AND l.Status = 'Published'
     GROUP BY e.ExerciseId, e.LessonId, l.LevelId, l.LessonNumber, l.Title
     HAVING COUNT(q.QuestionId) < ${TARGET_QUESTIONS}
     ORDER BY l.LevelId, l.LessonNumber;`,
    ['ExerciseId', 'LessonId', 'LevelId', 'LessonNumber', 'LessonTitle', 'QCount', 'MaxOrder'],
  )

  console.log(`Found ${exercises.length} exercises with fewer than ${TARGET_QUESTIONS} questions.`)
  if (exercises.length === 0) return

  // Lấy từ vựng theo từng Lesson
  const lessonVocabsRaw = querySqlRows(
    `SELECT lv.LessonId,
            REPLACE(ISNULL(v.KoreanWord,''), '|', ' ') AS Ko,
            REPLACE(ISNULL(v.Romanization,''), '|', ' ') AS Roman,
            REPLACE(REPLACE(ISNULL(v.VietnameseMeaning,''), '|', ' '), CHAR(10), ' ') AS Vi
     FROM dbo.LessonVocabulary lv
     JOIN dbo.Vocabulary v ON v.VocabId = lv.VocabId
     ORDER BY lv.LessonId, lv.DisplayOrder;`,
    ['LessonId', 'Ko', 'Roman', 'Vi'],
  )

  const vocabByLesson = new Map()
  const allKo = []
  const allVi = []
  for (const r of lessonVocabsRaw) {
    const lid = Number(r.LessonId)
    if (!vocabByLesson.has(lid)) vocabByLesson.set(lid, [])
    vocabByLesson.get(lid).push(r)
    if (r.Ko) allKo.push(r.Ko)
    if (r.Vi) allVi.push(r.Vi)
  }

  // Lấy Jamo cards cho Chặng 1
  const jamoRaw = querySqlRows(
    `SELECT LessonId, REPLACE(REPLACE(ISNULL(ExamplesJson,''), '|', ' '), CHAR(10), ' ') AS ExamplesJson
     FROM dbo.LessonSections
     WHERE SectionType = 'jamo_cards' AND ExamplesJson IS NOT NULL;`,
    ['LessonId', 'ExamplesJson'],
  )
  const jamoByLesson = new Map()
  const allJamoKo = []
  const allJamoRoman = []
  for (const r of jamoRaw) {
    try {
      const arr = JSON.parse(r.ExamplesJson)
      if (Array.isArray(arr)) {
        jamoByLesson.set(Number(r.LessonId), arr)
        arr.forEach((j) => {
          if (j.ko) allJamoKo.push(j.ko)
          if (j.roman) allJamoRoman.push(j.roman)
        })
      }
    } catch {
      // ignore
    }
  }

  const sqlBlocks = [
    'USE [HangoDatasetDB];',
    'SET NOCOUNT ON;',
    'SET XACT_ABORT ON;',
    'BEGIN TRANSACTION;',
    'DECLARE @NewQId INT;',
  ]

  let addedTotal = 0

  for (const ex of exercises) {
    const exId = Number(ex.ExerciseId)
    const lid = Number(ex.LessonId)
    const currentCount = Number(ex.QCount)
    let nextOrder = Number(ex.MaxOrder) + 1
    const need = TARGET_QUESTIONS - currentCount

    const vocabs = vocabByLesson.get(lid) || []
    const jamos = jamoByLesson.get(lid) || []

    // Xây danh sách câu hỏi ứng viên từ chính bài học
    const candidates = []

    // 1. Câu hỏi Jamo (cho Chặng 1)
    jamos.forEach((j, idx) => {
      if (j.ko && j.roman) {
        candidates.push({
          prompt: `Chữ cái Hangeul "${j.ko}" có cách đọc phiên âm nào sau đây?`,
          highlight: j.ko,
          correct: j.roman,
          pool: allJamoRoman,
          explanation: `Chữ "${j.ko}" đọc là "${j.roman}" (${j.vi || ''}).`,
          seed: exId + idx * 3,
        })
        candidates.push({
          prompt: `Ký tự Hangeul nào tương ứng với âm đọc "${j.roman}"?`,
          highlight: j.roman,
          correct: j.ko,
          pool: allJamoKo,
          explanation: `Âm đọc "${j.roman}" tương ứng với ký tự "${j.ko}".`,
          seed: exId + idx * 5 + 1,
        })
      }
    })

    // 2. Câu hỏi Từ vựng (Hàn -> Việt & Việt -> Hàn)
    vocabs.forEach((v, idx) => {
      if (v.Ko && v.Vi) {
        candidates.push({
          prompt: `Từ tiếng Hàn "${v.Ko}" trong bài học có nghĩa là gì?`,
          highlight: v.Ko,
          correct: v.Vi,
          pool: [...vocabs.map((x) => x.Vi), ...allVi.slice(0, 40)],
          explanation: `"${v.Ko}"${v.Roman ? ` (${v.Roman})` : ''} có nghĩa là "${v.Vi}".`,
          seed: exId + idx * 7 + 2,
        })
        candidates.push({
          prompt: `Chọn từ tiếng Hàn đúng với nghĩa "${v.Vi}":`,
          highlight: v.Vi,
          correct: v.Ko,
          pool: [...vocabs.map((x) => x.Ko), ...allKo.slice(0, 40)],
          explanation: `"${v.Vi}" trong tiếng Hàn viết là "${v.Ko}".`,
          seed: exId + idx * 11 + 4,
        })
      }
    })

    // 3. Fallback nếu buổi học có ít từ vựng
    let fbIdx = 0
    while (candidates.length < need && fbIdx < lessonVocabsRaw.length) {
      const v = lessonVocabsRaw[(lid * 7 + fbIdx * 13) % lessonVocabsRaw.length]
      fbIdx++
      if (v && v.Ko && v.Vi) {
        candidates.push({
          prompt: `Nghĩa tiếng Việt chính xác của từ "${v.Ko}" là gì?`,
          highlight: v.Ko,
          correct: v.Vi,
          pool: allVi.slice(0, 40),
          explanation: `"${v.Ko}" có nghĩa là "${v.Vi}".`,
          seed: exId + fbIdx * 19,
        })
      }
    }

    const picked = candidates.slice(0, need)
    picked.forEach((c, idx) => {
      const qCode = `AUTO10_EX${exId}_Q${nextOrder}_${idx}`
      const dist = pickDistractors(c.pool, c.correct, 3)
      const opts = buildOptions(c.correct, dist, c.seed)

      sqlBlocks.push(`
INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (${exId}, ${esc(qCode)}, 'multiple_choice', ${esc(c.prompt)}, ${esc(c.highlight)}, ${esc(c.explanation)}, 10, ${nextOrder}, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, '${opts[0].label}', ${esc(opts[0].text)}, ${opts[0].isCorrect}, 1),
  (@NewQId, '${opts[1].label}', ${esc(opts[1].text)}, ${opts[1].isCorrect}, 2),
  (@NewQId, '${opts[2].label}', ${esc(opts[2].text)}, ${opts[2].isCorrect}, 3),
  (@NewQId, '${opts[3].label}', ${esc(opts[3].text)}, ${opts[3].isCorrect}, 4);`)

      nextOrder++
      addedTotal++
    })
  }

  sqlBlocks.push('COMMIT TRANSACTION;')

  const outSql = path.join(process.cwd(), 'scripts', 'sql', 'expand_quizzes_to_10_generated.sql')
  fs.writeFileSync(outSql, '\uFEFF' + sqlBlocks.join('\n'), 'utf8')

  execFileSync('sqlcmd', ['-S', SERVER, '-d', DB, '-E', '-C', '-f', '65001', '-i', outSql], {
    encoding: 'utf8',
    stdio: 'inherit',
  })

  console.log(`Added ${addedTotal} questions so all exercises reach ${TARGET_QUESTIONS} questions.`)
}

main().catch((err) => {
  console.error('Error:', err)
  process.exit(1)
})
