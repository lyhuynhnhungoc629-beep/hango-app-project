/**
 * Script kéo dữ liệu từ vựng chuẩn Hàn - Việt từ Open API Viện Ngôn ngữ Quốc gia Hàn Quốc (krdict.korean.go.kr)
 * Cách dùng:
 *   1. Đăng ký API Key miễn phí tại: https://krdict.korean.go.kr/openApi/openApiInfo
 *   2. Thêm KRDICT_API_KEY=your_key vào file .env.local (hoặc truyền --key=your_key)
 *   3. Chạy: node scripts/import_krdict_vocab.mjs --level=1 --query=가족
 *      Hoặc chạy không truyền --query để tự động kéo bộ từ khóa cốt lõi theo từng cấp độ TOPIK.
 */

import fs from 'fs'
import path from 'path'

function loadEnvKey() {
  if (process.env.KRDICT_API_KEY) return process.env.KRDICT_API_KEY
  for (const envFile of ['.env.local', '.env']) {
    const p = path.join(process.cwd(), envFile)
    if (fs.existsSync(p)) {
      const content = fs.readFileSync(p, 'utf8')
      const match = content.match(/^KRDICT_API_KEY\s*=\s*(.+)$/m)
      if (match) return match[1].trim().replace(/^["']|["']$/g, '')
    }
  }
  return ''
}

function parseArgs() {
  const args = process.argv.slice(2)
  const out = { key: '', level: '1', query: '', num: 50 }
  for (const a of args) {
    if (a.startsWith('--key=')) out.key = a.slice(6)
    else if (a.startsWith('--level=')) out.level = a.slice(8)
    else if (a.startsWith('--query=')) out.query = a.slice(8)
    else if (a.startsWith('--num=')) out.num = Number(a.slice(6)) || 20
  }
  return out
}

function extractTag(xml, tag) {
  const regex = new RegExp(`<${tag}><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>|<${tag}>([\\s\\S]*?)<\\/${tag}>`, 'i')
  const match = xml.match(regex)
  if (!match) return ''
  return (match[1] ?? match[2] ?? '').trim()
}

function extractAllBlocks(xml, tag) {
  const regex = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, 'gi')
  const blocks = []
  let m
  while ((m = regex.exec(xml)) !== null) blocks.push(m[1])
  return blocks
}

async function fetchKrdict({ key, query, level, num }) {
  const params = new URLSearchParams({
    key,
    q: query,
    part: 'word',
    sort: 'popular',
    num: String(Math.min(100, Math.max(10, num))),
    start: '1',
    translated: 'y',
    trans_lang: '7',
  })
  if (level) {
    const normalizedLevel = level.startsWith('level') ? level : `level${level}`
    params.set('level', normalizedLevel)
  }

  const res = await fetch(`https://krdict.korean.go.kr/api/search?${params.toString()}`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const xml = await res.text()
  const errCode = extractTag(xml, 'error_code')
  if (errCode) throw new Error(`API Error [${errCode}]: ${extractTag(xml, 'message')}`)

  return extractAllBlocks(xml, 'item').map((itemXml) => {
    const firstSense = extractAllBlocks(itemXml, 'sense')[0] || ''
    const trans = extractAllBlocks(firstSense, 'translation')[0] || ''
    const ex = extractAllBlocks(firstSense, 'example_info')[0] || ''
    return {
      targetCode: extractTag(itemXml, 'target_code'),
      wordKr: extractTag(itemXml, 'word'),
      pronunciation: extractTag(itemXml, 'pronunciation'),
      hanja: extractTag(itemXml, 'origin'),
      pos: extractTag(itemXml, 'pos'),
      wordGrade: extractTag(itemXml, 'word_grade'),
      meaningVi: extractTag(trans, 'trans_word') || extractTag(trans, 'trans_dfn'),
      definitionVi: extractTag(trans, 'trans_dfn'),
      exampleKr: extractTag(ex, 'example'),
      sourceUrl: extractTag(itemXml, 'link'),
    }
  })
}

async function main() {
  const args = parseArgs()
  const apiKey = args.key || loadEnvKey()
  if (!apiKey) {
    console.error('❌ Thiếu KRDICT_API_KEY!')
    console.error('👉 Đăng ký miễn phí tại: https://krdict.korean.go.kr/openApi/openApiInfo')
    console.error('👉 Sau đó thêm KRDICT_API_KEY=... vào .env.local hoặc chạy với --key=...')
    process.exit(1)
  }

  const defaultQueriesByLevel = {
    '1': ['가족', '학교', '음식', '날씨', '시간', '여행', '교통', '쇼핑'],
    '2': ['경제', '문화', '환경', '직장', '건강', '기술', '의료', '교육'],
    '3': ['사회', '철학', '정책', '연구', '전통', '법률', '예술', '과학'],
  }

  const queries = args.query ? [args.query] : (defaultQueriesByLevel[args.level] || ['한국'])
  const allItems = []

  for (const q of queries) {
    console.log(`🔍 Đang tải từ vựng cấp độ ${args.level} cho chủ đề "${q}"...`)
    const items = await fetchKrdict({ key: apiKey, query: q, level: args.level, num: args.num })
    allItems.push(...items)
  }

  const outDir = path.join(process.cwd(), 'data', 'sources')
  fs.mkdirSync(outDir, { recursive: true })
  const outPath = path.join(outDir, `krdict_level_${args.level}.json`)
  fs.writeFileSync(outPath, JSON.stringify({ level: args.level, fetchedAt: new Date().toISOString(), count: allItems.length, items: allItems }, null, 2), 'utf8')
  console.log(`✅ Đã lưu ${allItems.length} từ vựng chuẩn Hàn-Việt vào: ${outPath}`)
}

main().catch((err) => {
  console.error('❌ Lỗi:', err.message)
  process.exit(1)
})
