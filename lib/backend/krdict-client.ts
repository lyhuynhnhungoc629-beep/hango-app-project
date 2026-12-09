/**
 * Client kết nối Open API Từ điển Tiếng Hàn cho người học (NIKL - krdict.korean.go.kr)
 * Tài liệu API: https://krdict.korean.go.kr/openApi/openApiInfo
 * Hỗ trợ dịch nghĩa Tiếng Việt (trans_lang=7).
 */

export interface KrdictVocabItem {
  targetCode: string
  wordKr: string
  pronunciation: string
  hanja: string
  pos: string
  wordGrade: '초급' | '중급' | '고급' | string
  topikLevelTag: 'TOPIK I (Sơ cấp)' | 'TOPIK II (Trung cấp)' | 'TOPIK II (Cao cấp)' | 'Phổ thông'
  meaningVi: string
  definitionVi: string
  exampleKr: string
  exampleVi: string
  sourceUrl: string
}

export interface KrdictSearchOptions {
  apiKey: string
  query: string
  num?: number
  start?: number
  /** 'word' | 'ip' | 'dfn' | 'exam' */
  part?: 'word' | 'ip' | 'dfn' | 'exam'
  /** 1: 초급 (Sơ cấp), 2: 중급 (Trung cấp), 3: 고급 (Cao cấp) */
  level?: '1' | '2' | '3'
}

const KRDICT_ENDPOINT = 'https://krdict.korean.go.kr/api/search'

function extractTag(xml: string, tag: string): string {
  const regex = new RegExp(`<${tag}><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>|<${tag}>([\\s\\S]*?)<\\/${tag}>`, 'i')
  const match = xml.match(regex)
  if (!match) return ''
  return (match[1] ?? match[2] ?? '').trim()
}

function extractAllBlocks(xml: string, tag: string): string[] {
  const regex = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, 'gi')
  const blocks: string[] = []
  let m: RegExpExecArray | null
  while ((m = regex.exec(xml)) !== null) {
    blocks.push(m[1])
  }
  return blocks
}

function mapGradeToTopik(grade: string): KrdictVocabItem['topikLevelTag'] {
  if (grade.includes('초급')) return 'TOPIK I (Sơ cấp)'
  if (grade.includes('중급')) return 'TOPIK II (Trung cấp)'
  if (grade.includes('고급')) return 'TOPIK II (Cao cấp)'
  return 'Phổ thông'
}

/**
 * Tìm kiếm từ vựng tiếng Hàn kèm nghĩa tiếng Việt từ API chính thức của Viện Ngôn ngữ Quốc gia Hàn Quốc.
 */
export async function searchKrdictVietnamese(options: KrdictSearchOptions): Promise<KrdictVocabItem[]> {
  const { apiKey, query, num = 10, start = 1, part = 'word', level } = options
  if (!apiKey) {
    throw new Error('Thiếu KRDICT_API_KEY. Vui lòng đăng ký miễn phí tại https://krdict.korean.go.kr/openApi/openApiInfo')
  }

  const params = new URLSearchParams({
    key: apiKey,
    q: query,
    part,
    sort: 'popular',
    num: String(Math.min(100, Math.max(10, num))),
    start: String(Math.max(1, start)),
    translated: 'y',
    trans_lang: '7', // 7 = Tiếng Việt (Vietnamese)
  })

  if (level) {
    const normalizedLevel = level.startsWith('level') ? level : `level${level}`
    params.set('level', normalizedLevel)
  }

  const res = await fetch(`${KRDICT_ENDPOINT}?${params.toString()}`, {
    method: 'GET',
    headers: { Accept: 'application/xml, text/xml' },
  })

  if (!res.ok) {
    throw new Error(`NIKL API lỗi HTTP ${res.status}: ${res.statusText}`)
  }

  const xml = await res.text()
  const errorCode = extractTag(xml, 'error_code')
  if (errorCode) {
    const errorMsg = extractTag(xml, 'message')
    throw new Error(`NIKL API lỗi [${errorCode}]: ${errorMsg}`)
  }

  const items = extractAllBlocks(xml, 'item')
  return items.map((itemXml) => {
    const targetCode = extractTag(itemXml, 'target_code')
    const wordKr = extractTag(itemXml, 'word')
    const pronunciation = extractTag(itemXml, 'pronunciation')
    const hanja = extractTag(itemXml, 'origin')
    const pos = extractTag(itemXml, 'pos')
    const wordGrade = extractTag(itemXml, 'word_grade')
    const sourceUrl = extractTag(itemXml, 'link')

    const senseBlocks = extractAllBlocks(itemXml, 'sense')
    const firstSense = senseBlocks[0] || ''
    const transBlock = extractAllBlocks(firstSense, 'translation')[0] || ''
    const meaningVi = extractTag(transBlock, 'trans_word')
    const definitionVi = extractTag(transBlock, 'trans_dfn')

    const exampleBlocks = extractAllBlocks(firstSense, 'example_info')
    const firstEx = exampleBlocks[0] || ''
    const exampleKr = extractTag(firstEx, 'example')
    const exampleVi = ''

    return {
      targetCode,
      wordKr,
      pronunciation,
      hanja,
      pos,
      wordGrade,
      topikLevelTag: mapGradeToTopik(wordGrade),
      meaningVi: meaningVi || definitionVi,
      definitionVi,
      exampleKr,
      exampleVi,
      sourceUrl,
    }
  })
}
