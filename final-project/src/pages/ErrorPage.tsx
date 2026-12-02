import { Link, isRouteErrorResponse, useRouteError } from "react-router"
import s from "../styles/ui.module.css"

export function ErrorPage() {
  const error = useRouteError()

  let message = "Сталася непередбачувана помилка."
  if (isRouteErrorResponse(error)) {
    message = `${error.status} ${error.statusText}`
  } else if (error instanceof Error) {
    message = error.message
  }

  return (
    <div className={s.centerBox}>
      <p className={s.bigCode}>⚠️</p>
      <h1 className={s.h1}>Щось пішло не так</h1>
      <p className={s.muted}>{message}</p>
      <p>
        <Link to="/books" className={`${s.btn} ${s.btnPrimary}`}>
          На головну
        </Link>
      </p>
    </div>
  )
}
