import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { newCardSchema } from "../schemas/librarySchemas"
import type { NewCardFormValues } from "../schemas/librarySchemas"
import s from "../styles/ui.module.css"
import type { Book, Visitor } from "../types/library.types"
import { getErrorMessage } from "../utils/errors"
import { FormField } from "./FormField"
import { Modal } from "./Modal"

interface NewCardDialogProps {
  visitors: Visitor[]
  /** Усі книги; у списку показуються лише ті, де copies > 0 */
  books: Book[]
  onSubmit: (values: NewCardFormValues) => Promise<unknown>
  onClose: () => void
}

export function NewCardDialog({ visitors, books, onSubmit, onClose }: NewCardDialogProps) {
  const availableBooks = books.filter((b) => b.copies > 0)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<NewCardFormValues>({
    resolver: zodResolver(newCardSchema),
    defaultValues: { visitorId: "", bookId: "" },
  })

  const submit = handleSubmit(async (values) => {
    try {
      await onSubmit(values)
      onClose()
    } catch (error) {
      setError("root", { message: getErrorMessage(error) })
    }
  })

  return (
    <Modal title="Нова картка видачі" onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <FormField label="Відвідувач" htmlFor="visitorId" error={errors.visitorId?.message}>
          <select
            id="visitorId"
            className={`${s.select} ${errors.visitorId ? s.inputError : ""}`}
            {...register("visitorId")}
          >
            <option value="">— Оберіть відвідувача —</option>
            {visitors.map((v) => (
              <option key={v.id} value={v.id}>
                {v.fullName}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Книга" htmlFor="bookId" error={errors.bookId?.message}>
          <select
            id="bookId"
            className={`${s.select} ${errors.bookId ? s.inputError : ""}`}
            {...register("bookId")}
          >
            <option value="">— Оберіть книгу —</option>
            {availableBooks.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title} ({b.author}) — в наявності: {b.copies}
              </option>
            ))}
          </select>
        </FormField>

        {availableBooks.length === 0 && (
          <p className={s.notice}>Зараз немає жодної книги в наявності.</p>
        )}

        {errors.root && (
          <p className={s.error} role="alert">
            {errors.root.message}
          </p>
        )}

        <div className={s.actions}>
          <button type="button" className={s.btn} onClick={onClose}>
            Скасувати
          </button>
          <button
            type="submit"
            className={`${s.btn} ${s.btnPrimary}`}
            disabled={isSubmitting || availableBooks.length === 0}
          >
            {isSubmitting ? "Видача…" : "Видати"}
          </button>
        </div>
      </form>
    </Modal>
  )
}
