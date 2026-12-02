import { useEffect, useRef } from "react"
import type { ReactNode } from "react"
import s from "../styles/ui.module.css"

interface ModalProps {
  title: string
  onClose: () => void
  children: ReactNode
}

/** Модальне вікно на базі нативного <dialog>. Монтується лише коли відкрите. */
export function Modal({ title, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      onClose={onClose}
      onClick={(e) => {
        // клік по підкладці (backdrop) закриває вікно
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className={s.dialogBody}>
        <h2 className={s.dialogTitle}>{title}</h2>
        {children}
      </div>
    </dialog>
  )
}
