export const HANGO_DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/12XCxhqbJCQUDsO0P7CBh6Xr3HXFeoYfj?usp=sharing'

export interface BookVocabItem {
  ko: string
  roman: string
  vi: string
  exampleKo?: string
  exampleVi?: string
}

export interface BookVocabLesson {
  id: string
  number: number
  titleKo: string
  titleVi: string
  words: BookVocabItem[]
}

export interface BookGrammarExample {
  ko: string
  vi: string
}

export interface BookGrammarItem {
  pattern: string
  meaningVi: string
  usage: string
  definition?: string
  scope?: string
  note?: string
  exampleKo: string
  exampleVi: string
  examples?: BookGrammarExample[]
}

export interface BookGrammarLesson {
  id: string
  number: number
  titleKo: string
  titleVi: string
  patterns: BookGrammarItem[]
}

export interface HangoBook {
  level: 1 | 2 | 3 | 4 | 5 | 6
  title: string
  bookName: string
  pdfFileName: string
  topikBadge: 'TOPIK I' | 'TOPIK II'
  coverImage: string
  shortDesc: string
  fullDesc: string
  vocabLessons: BookVocabLesson[]
  grammarLessons: BookGrammarLesson[]
}

import { BOOK_1 } from '@/lib/books/book-1'
import { BOOKS_2_TO_6 } from '@/lib/books/books-2-to-6'

export const HANGO_BOOKS: HangoBook[] = [BOOK_1, ...BOOKS_2_TO_6]

export function getHangoBook(level: number): HangoBook | undefined {
  return HANGO_BOOKS.find((b) => b.level === level)
}
