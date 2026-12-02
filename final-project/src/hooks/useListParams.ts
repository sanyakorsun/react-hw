import { useSearchParams } from "react-router"

/**
 * Синхронізує пошук (?q=) і сортування (?sort=) з URL.
 * Невалідне значення sort замінюється на значення за замовчуванням.
 */
export function useListParams<K extends string>(allowed: readonly K[], fallback: K) {
  const [searchParams, setSearchParams] = useSearchParams()

  const q = searchParams.get("q") ?? ""
  const rawSort = searchParams.get("sort")
  const sort: K =
    rawSort !== null && (allowed as readonly string[]).includes(rawSort)
      ? (rawSort as K)
      : fallback

  const update = (key: "q" | "sort", value: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true },
    )
  }

  return {
    q,
    sort,
    setQ: (value: string) => update("q", value),
    setSort: (value: string) => update("sort", value),
  }
}
