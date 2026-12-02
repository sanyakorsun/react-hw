import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { visitorSchema } from "../schemas/librarySchemas"
import type { VisitorFormValues } from "../schemas/librarySchemas"
import s from "../styles/ui.module.css"
import type { Visitor } from "../types/library.types"
import { getErrorMessage } from "../utils/errors"
import { FormField } from "./FormField"
import { Modal } from "./Modal"

interface VisitorFormDialogProps {
  /** Якщо передано — режим редагування, інакше — створення */
  visitor?: Visitor
  onSubmit: (values: VisitorFormValues) => Promise<unknown>
  onClose: () => void
}

export function VisitorFormDialog({ visitor, onSubmit, onClose }: VisitorFormDialogProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<VisitorFormValues>({
    resolver: zodResolver(visitorSchema),
    defaultValues: {
      fullName: visitor?.fullName ?? "",
      phone: visitor?.phone ?? "",
    },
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
    <Modal title={visitor ? "Редагувати відвідувача" : "Новий відвідувач"} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <FormField label="ПІБ" htmlFor="fullName" error={errors.fullName?.message}>
          <input
            id="fullName"
            className={`${s.input} ${errors.fullName ? s.inputError : ""}`}
            {...register("fullName")}
          />
        </FormField>

        <FormField label="Телефон" htmlFor="phone" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            placeholder="050 123-45-67"
            className={`${s.input} ${errors.phone ? s.inputError : ""}`}
            {...register("phone")}
          />
        </FormField>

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
            {isSubmitting ? "Збереження…" : visitor ? "Зберегти" : "Додати"}
          </button>
        </div>
      </form>
    </Modal>
  )
}
