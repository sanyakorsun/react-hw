import type { ReactNode } from "react"
import s from "../styles/ui.module.css"
import { Modal } from "./Modal"

interface ConfirmDialogProps {
  title: string
  children: ReactNode
  confirmLabel?: string
  confirmDisabled?: boolean
  isPending?: boolean
  error?: string | null
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({
  title,
  children,
  confirmLabel = "Підтвердити",
  confirmDisabled = false,
  isPending = false,
  error = null,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal title={title} onClose={onCancel}>
      <div>{children}</div>
      {error && (
        <p className={s.error} role="alert">
          {error}
        </p>
      )}
      <div className={s.actions}>
        <button type="button" className={s.btn} onClick={onCancel}>
          Скасувати
        </button>
        <button
          type="button"
          className={`${s.btn} ${s.btnDanger}`}
          disabled={confirmDisabled || isPending}
          onClick={onConfirm}
        >
          {isPending ? "Зачекайте…" : confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
