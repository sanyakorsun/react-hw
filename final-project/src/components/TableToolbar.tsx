import type { ReactNode } from "react"
import s from "../styles/ui.module.css"

export interface SortOption {
  value: string
  label: string
}

interface TableToolbarProps {
  q: string
  sort: string
  sortOptions: SortOption[]
  searchPlaceholder: string
  onQueryChange: (value: string) => void
  onSortChange: (value: string) => void
  children?: ReactNode
}

/** Спільна панель пошуку (<input>) та сортування (<select>). */
export function TableToolbar({
  q,
  sort,
  sortOptions,
  searchPlaceholder,
  onQueryChange,
  onSortChange,
  children,
}: TableToolbarProps) {
  return (
    <div className={s.toolbar}>
      <div className={s.search}>
        <input
          type="search"
          className={s.input}
          value={q}
          placeholder={searchPlaceholder}
          aria-label="Пошук"
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>
      <div className={s.sortBox}>
        <select
          className={s.select}
          value={sort}
          aria-label="Сортування"
          onChange={(e) => onSortChange(e.target.value)}
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      {children}
    </div>
  )
}
