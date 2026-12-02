import type { ReactNode } from "react"
import s from "../styles/ui.module.css"

interface FormFieldProps {
  label: string
  htmlFor: string
  error?: string
  children: ReactNode
}

export function FormField({ label, htmlFor, error, children }: FormFieldProps) {
  return (
    <div className={s.field}>
      <label className={s.label} htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error && (
        <p className={s.error} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
