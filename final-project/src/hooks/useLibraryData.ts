import { useQuery } from "@tanstack/react-query"
import { booksApi } from "../api/booksApi"
import { cardsApi } from "../api/cardsApi"
import { queryKeys } from "../api/queryClient"
import { visitorsApi } from "../api/visitorsApi"
import type { Book, LoanCard, Visitor } from "../types/library.types"

const EMPTY_BOOKS: Book[] = []
const EMPTY_VISITORS: Visitor[] = []
const EMPTY_CARDS: LoanCard[] = []

/** Завантажує книги, відвідувачів і картки (кеш TanStack Query). */
export function useLibraryData() {
  const books = useQuery({ queryKey: queryKeys.books, queryFn: booksApi.getAll })
  const visitors = useQuery({ queryKey: queryKeys.visitors, queryFn: visitorsApi.getAll })
  const cards = useQuery({ queryKey: queryKeys.cards, queryFn: cardsApi.getAll })

  const failed = [books, visitors, cards].find((q) => q.isError)

  return {
    books: books.data ?? EMPTY_BOOKS,
    visitors: visitors.data ?? EMPTY_VISITORS,
    cards: cards.data ?? EMPTY_CARDS,
    isPending: books.isPending || visitors.isPending || cards.isPending,
    isError: failed !== undefined,
    error: failed?.error ?? null,
    refetch: () => {
      void books.refetch()
      void visitors.refetch()
      void cards.refetch()
    },
  }
}
