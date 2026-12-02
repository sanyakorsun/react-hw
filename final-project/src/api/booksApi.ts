import type { Book } from "../types/library.types"
import { http } from "./client"

export type BookPatch = Partial<Omit<Book, "id">>

export const booksApi = {
  getAll: async (): Promise<Book[]> => (await http.get<Book[]>("/books")).data,
  getById: async (id: string): Promise<Book> => (await http.get<Book>(`/books/${id}`)).data,
  create: async (book: Book): Promise<Book> => (await http.post<Book>("/books", book)).data,
  update: async (id: string, patch: BookPatch): Promise<Book> =>
    (await http.patch<Book>(`/books/${id}`, patch)).data,
  remove: async (id: string): Promise<void> => {
    await http.delete(`/books/${id}`)
  },
}
