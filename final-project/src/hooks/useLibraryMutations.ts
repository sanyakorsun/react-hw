import { useMutation, useQueryClient } from "@tanstack/react-query"
import { booksApi } from "../api/booksApi"
import { cardsApi } from "../api/cardsApi"
import { queryKeys } from "../api/queryClient"
import { visitorsApi } from "../api/visitorsApi"
import type { BookFormValues, VisitorFormValues } from "../schemas/librarySchemas"
import { todayISO } from "../utils/date"
import { nextId } from "../utils/id"

export function useAddBook() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (values: BookFormValues) => {
      const books = await booksApi.getAll()
      return booksApi.create({ id: nextId(books), ...values })
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.books }),
  })
}

export function useUpdateBook() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: BookFormValues }) =>
      booksApi.update(id, values),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.books }),
  })
}

export function useDeleteBook() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const loans = await cardsApi.getByBook(id)
      if (loans.some((c) => c.returnDate === null)) {
        throw new Error("Книгу зараз видано — спочатку оформіть її повернення.")
      }
      await booksApi.remove(id)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.books }),
  })
}

export function useAddVisitor() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (values: VisitorFormValues) => {
      const visitors = await visitorsApi.getAll()
      return visitorsApi.create({ id: nextId(visitors), ...values })
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.visitors }),
  })
}

export function useUpdateVisitor() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: VisitorFormValues }) =>
      visitorsApi.update(id, values),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.visitors }),
  })
}

/** Видача книги: створює картку та зменшує copies на 1. */
export function useBorrowBook() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ visitorId, bookId }: { visitorId: string; bookId: string }) => {
      const book = await booksApi.getById(bookId)
      if (book.copies <= 0) throw new Error("Цієї книги немає в наявності.")
      const cards = await cardsApi.getAll()
      await cardsApi.create({
        id: nextId(cards),
        visitorId,
        bookId,
        borrowDate: todayISO(),
        returnDate: null,
      })
      await booksApi.update(bookId, { copies: book.copies - 1 })
    },
    onSuccess: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: queryKeys.books }),
        qc.invalidateQueries({ queryKey: queryKeys.cards }),
      ]),
  })
}

/** Повернення книги: ставить returnDate та збільшує copies на 1. */
export function useReturnBook() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (cardId: string) => {
      const card = await cardsApi.getById(cardId)
      if (card.returnDate !== null) return
      const book = await booksApi.getById(card.bookId)
      await cardsApi.update(cardId, { returnDate: todayISO() })
      await booksApi.update(book.id, { copies: book.copies + 1 })
    },
    onSuccess: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: queryKeys.books }),
        qc.invalidateQueries({ queryKey: queryKeys.cards }),
      ]),
  })
}
