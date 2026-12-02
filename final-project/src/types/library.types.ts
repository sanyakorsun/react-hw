export interface Book {
  id: string
  title: string
  author: string
  year: number
  publisher: string
  pages: number
  copies: number
}

export interface Visitor {
  id: string
  fullName: string
  phone: string
}

export interface LoanCard {
  id: string
  visitorId: string
  bookId: string
  /** Дата у форматі ISO: YYYY-MM-DD */
  borrowDate: string
  /** null, поки книга не повернена */
  returnDate: string | null
}
