import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { bookSchema } from "../schemas/librarySchemas"
import type { BookFormValues } from "../schemas/librarySchemas"
import s from "../styles/ui.module.css"
import type { Book } from "../types/library.types"
import { getErrorMessage } from "../utils/errors"
import { FormField } from "./FormField"
import { Modal } from "./Modal"

interface BookFormDialogProps {
  /** Якщо передано — режим редагування, інакше — створення */
  book?: Book
  onSubmit: (values: BookFormValues) => Promise<unknown>
  onClose: () => void
}

export function BookFormDialog({ book, onSubmit, onClose }: BookFormDialogProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookFormValues>({
    resolver: zodResolver(bookSchema),
    defaultValues: book
      ? {
          title: book.title,
          author: book.author,
          year: book.year,
          publisher: book.publisher,
          pages: book.pages,
          copies: book.copies,
        }
      : { title: "", author: "", publisher: "" },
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
    <Modal title={book ? "Редагувати книгу" : "Нова книга"} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <FormField label="Назва" htmlFor="title" error={errors.title?.message}>
          <input
            id="title"
            className={`${s.input} ${errors.title ? s.inputError : ""}`}
            {...register("title")}
          />
        </FormField>

        <FormField label="Автор" htmlFor="author" error={errors.author?.message}>
          <input
            id="author"
            className={`${s.input} ${errors.author ? s.inputError : ""}`}
            {...register("author")}
          />
        </FormField>

        <FormField label="Видавництво" htmlFor="publisher" error={errors.publisher?.message}>
          <input
            id="publisher"
            className={`${s.input} ${errors.publisher ? s.inputError : ""}`}
            {...register("publisher")}
          />
        </FormField>

        <div className={s.formGrid}>
          <FormField label="Рік" htmlFor="year" error={errors.year?.message}>
            <input
              id="year"
              type="number"
              className={`${s.input} ${errors.year ? s.inputError : ""}`}
              {...register("year", { valueAsNumber: true })}
            />
          </FormField>

          <FormField label="Сторінок" htmlFor="pages" error={errors.pages?.message}>
            <input
              id="pages"
              type="number"
              className={`${s.input} ${errors.pages ? s.inputError : ""}`}
              {...register("pages", { valueAsNumber: true })}
            />
          </FormField>

          <FormField label="Примірників" htmlFor="copies" error={errors.copies?.message}>
            <input
              id="copies"
              type="number"
              className={`${s.input} ${errors.copies ? s.inputError : ""}`}
              {...register("copies", { valueAsNumber: true })}
            />
          </FormField>
        </div>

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
            disabled={isSubmitting}
          >
            {isSubmitting ? "Збереження…" : book ? "Зберегти" : "Додати"}
          </button>
        </div>
      </form>
    </Modal>
  )
}
