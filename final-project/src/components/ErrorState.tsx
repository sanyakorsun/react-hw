import s from "../styles/ui.module.css"
import { getErrorMessage } from "../utils/errors"

interface ErrorStateProps {
  error: unknown
  onRetry: () => void
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div className={`${s.tableWrap} ${s.centerBox}`} role="alert">
      <p className={s.bigCode}>⚠️</p>
      <h2>Не вдалося завантажити дані</h2>
      <p className={s.muted}>{getErrorMessage(error)}</p>
      <button type="button" className={`${s.btn} ${s.btnPrimary}`} onClick={onRetry}>
        Спробувати ще раз
      </button>
    </div>
  )
}
