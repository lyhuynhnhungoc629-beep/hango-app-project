/**
 * Script chuyển đổi dữ liệu từ data/sources/krdict_level_*.json
 * thành câu lệnh SQL idempotent (scripts/sql/seed_krdict_vocab.sql) để nạp vào HangoDatasetDB (dbo.Vocabulary).
 *
 * Cách dùng:
 *   node scripts/seed_krdict_to_sqlserver.mjs
 */

import fs from 'fs'
import path from 'path'

function sqlStr(val) {
  if (val === null || val === undefined || val === '') return 'NULL'
  return `N'${String(val).replace(/'/g, "''")}'`
}

function mapLevelTag(level) {
  if (level === '1' || level === 'level1') return { topik: 'TOPIK I', cefr: 'A1', topic: 'Sơ cấp (KRDICT)' }
  if (level === '2' || level === 'level2') return { topik: 'TOPIK II', cefr: 'B1', topic: 'Trung cấp (KRDICT)' }
  if (level === '3' || level === 'level3') return { topik: 'TOPIK II', cefr: 'C1', topic: 'Cao cấp (KRDICT)' }
  return { topik: 'TOPIK I', cefr: 'A1', topic: 'Từ vựng (KRDICT)' }
}

function main() {
  const sourcesDir = path.join(process.cwd(), 'data', 'sources')
  const files = ['krdict_level_1.json', 'krdict_level_2.json', 'krdict_level_3.json']

  const seenWords = new Set()
  const statements = [
    '-- =============================================================================',
    '-- AUTO-GENERATED FROM KRDICT OPEN DATA (krdict.korean.go.kr)',
    '-- Database: HangoDatasetDB (.\\SQLEXPRESS)',
    '-- Idempotent: Chỉ chèn từ chưa tồn tại trong dbo.Vocabulary',
    '-- =============================================================================',
    'USE [HangoDatasetDB];',
    'GO',
    '',
  ]

  let totalCount = 0

  for (const file of files) {
    const filePath = path.join(sourcesDir, file)
    if (!fs.existsSync(filePath)) {
      console.warn(`⚠️ Không tìm thấy ${file}, bỏ qua.`)
      continue
    }

    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    const levelTag = mapLevelTag(data.level)
    const items = Array.isArray(data.items) ? data.items : []

    for (const item of items) {
      const wordKr = (item.wordKr || '').trim()
      const meaningVi = (item.meaningVi || item.definitionVi || '').trim()
      if (!wordKr || !meaningVi || seenWords.has(wordKr)) continue
      seenWords.add(wordKr)

      const { topik, topic } = mapLevelTag(data.level)
      const vocabCode = `KRDICT_${data.level}_${item.targetCode || totalCount + 1}`
      const hanja = (item.hanja || '').trim()
      const roman = (item.pronunciation || '').trim()
      const pos = (item.pos || 'Từ vựng').trim()
      const exampleKr = (item.exampleKr || '').trim()
      const exampleVi = (item.definitionVi || meaningVi).trim()

      statements.push(
        `IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = ${sqlStr(vocabCode)} OR KoreanWord = ${sqlStr(wordKr)})`,
        `BEGIN`,
        `    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)`,
        `    VALUES (${sqlStr(vocabCode)}, ${sqlStr(wordKr)}, ${sqlStr(hanja)}, ${sqlStr(roman)}, ${sqlStr(meaningVi)}, ${sqlStr(pos)}, ${sqlStr(exampleKr)}, ${sqlStr(exampleVi)}, ${sqlStr(topik)}, ${sqlStr(topic)}, 'Published');`,
        `END`,
        `GO`,
        '',
      )
      totalCount++
    }
  }

  statements.push(`PRINT N'✅ Đã nạp xong ${totalCount} từ vựng chuẩn từ krdict.korean.go.kr vào dbo.Vocabulary.';`)
  statements.push('GO')

  const outPath = path.join(process.cwd(), 'scripts', 'sql', 'seed_krdict_vocab.sql')
  fs.writeFileSync(outPath, statements.join('\n'), 'utf8')
  console.log(`✅ Đã tạo file SQL (${totalCount} từ vựng duy nhất): ${outPath}`)
}

main()
