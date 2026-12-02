import { z } from "zod"

/* ---------- Схеми форм (react-hook-form + zodResolver) ---------- */

export const bookSchema = z.object({
  title: z.string().trim().min(2, "Назва книги обов'язкова (мін. 2 символи)"),
  author: z.string().trim().min(2, "Ім'я автора обов'язкове (мін. 2 символи)"),
  year: z
    .number({ error: "Вкажіть рік видання" })
    .int("Рік має бути цілим числом")
    .min(1, "Рік має бути більшим за 0")
    .max(new Date().getFullYear(), "Рік не може бути в майбутньому"),
  publisher: z.string().trim().min(2, "Вкажіть назву видавництва"),
  pages: z
    .number({ error: "Вкажіть кількість сторінок" })
    .int("Кількість сторінок має бути цілим числом")
    .min(1, "Кількість сторінок має бути не менше 1"),
  copies: z
    .number({ error: "Вкажіть кількість примірників" })
    .int("Кількість примірників має бути цілим числом")
    .min(0, "Кількість примірників не може бути від'ємною"),
})

export type BookFormValues = z.infer<typeof bookSchema>

export const visitorSchema = z.object({
  fullName: z.string().trim().min(3, "ПІБ має містити щонайменше 3 символи"),
  phone: z
    .string()
    .trim()
    .min(1, "Вкажіть номер телефону")
    .regex(/^[0-9\s-]+$/, "Дозволено лише цифри, пробіли та дефіси"),
})

export type VisitorFormValues = z.infer<typeof visitorSchema>

export const newCardSchema = z.object({
  visitorId: z.string().min(1, "Оберіть відвідувача"),
  bookId: z.string().min(1, "Оберіть книгу"),
})

export type NewCardFormValues = z.infer<typeof newCardSchema>
