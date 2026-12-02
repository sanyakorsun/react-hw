import type { LoanCard } from "../types/library.types"
import { http } from "./client"

export type CardPatch = Partial<Omit<LoanCard, "id">>

export const cardsApi = {
  getAll: async (): Promise<LoanCard[]> => (await http.get<LoanCard[]>("/cards")).data,
  getById: async (id: string): Promise<LoanCard> =>
    (await http.get<LoanCard>(`/cards/${id}`)).data,
  getByBook: async (bookId: string): Promise<LoanCard[]> =>
    (await http.get<LoanCard[]>("/cards", { params: { bookId } })).data,
  create: async (card: LoanCard): Promise<LoanCard> =>
    (await http.post<LoanCard>("/cards", card)).data,
  update: async (id: string, patch: CardPatch): Promise<LoanCard> =>
    (await http.patch<LoanCard>(`/cards/${id}`, patch)).data,
}
