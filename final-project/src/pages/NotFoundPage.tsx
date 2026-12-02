import { Link } from "react-router"
import s from "../styles/ui.module.css"

export function NotFoundPage() {
  return (
    <div className={s.centerBox}>
      <p className={s.bigCode}>404</p>
      <h1 className={s.h1}>Сторінку не знайдено</h1>
      <p className={s.muted}>Такого маршруту в застосунку не існує.</p>
      <p>
        <Link to="/books" className={`${s.btn} ${s.btnPrimary}`}>
          До списку книг
        </Link>
      </p>
    </div>
  )
}
