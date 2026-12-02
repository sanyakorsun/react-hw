import type { Visitor } from "../types/library.types"
import { http } from "./client"

export type VisitorPatch = Partial<Omit<Visitor, "id">>

export const visitorsApi = {
  getAll: async (): Promise<Visitor[]> => (await http.get<Visitor[]>("/visitors")).data,
  create: async (visitor: Visitor): Promise<Visitor> =>
    (await http.post<Visitor>("/visitors", visitor)).data,
  update: async (id: string, patch: VisitorPatch): Promise<Visitor> =>
    (await http.patch<Visitor>(`/visitors/${id}`, patch)).data,
}
