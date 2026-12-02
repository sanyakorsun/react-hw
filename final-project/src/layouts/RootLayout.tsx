import { NavLink, Outlet } from "react-router"
import s from "../styles/ui.module.css"

const NAV_ITEMS = [
  { to: "/books", label: "Книги" },
  { to: "/visitors", label: "Відвідувачі" },
  { to: "/cards", label: "Картки" },
  { to: "/statistics", label: "Статистика" },
] as const

export function RootLayout() {
  return (
    <div className={s.app}>
      <header className={s.header}>
        <div className={s.headerInner}>
          <span className={s.brand}>📚 Library Manager</span>
          <nav className={s.nav} aria-label="Головне меню">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `${s.link} ${isActive ? s.active : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className={s.main}>
        <Outlet />
      </main>
    </div>
  )
}
