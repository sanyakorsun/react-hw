import { useMemo } from "react"
import { ErrorState } from "../components/ErrorState"
import { LoadingState } from "../components/LoadingState"
import { useLibraryData } from "../hooks/useLibraryData"
import s from "../styles/ui.module.css"
import type { Book, Visitor } from "../types/library.types"

interface TopEntry<T> {
  item: T
  count: number
}

function countBy(ids: string[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1)
  return counts
}

function topFive<T>(counts: Map<string, number>, byId: Map<string, T>): TopEntry<T>[] {
  return [...counts]
    .flatMap(([id, count]) => {
      const item = byId.get(id)
      return item ? [{ item, count }] : []
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
}

export function StatisticsPage() {
  const { books, visitors, cards, isPending, isError, error, refetch } = useLibraryData()

  const topBooks = useMemo(() => {
    const byId = new Map(books.map((b): [string, Book] => [b.id, b]))
    return topFive(countBy(cards.map((c) => c.bookId)), byId)
  }, [books, cards])

  const topVisitors = useMemo(() => {
    const byId = new Map(visitors.map((v): [string, Visitor] => [v.id, v]))
    return topFive(countBy(cards.map((c) => c.visitorId)), byId)
  }, [visitors, cards])

  if (isError) return <ErrorState error={error} onRetry={refetch} />
  if (isPending) return <LoadingState />

  return (
    <section>
      <div className={s.pageHead}>
        <h1 className={s.h1}>Статистика</h1>
      </div>

      <div className={s.statsGrid}>
        <div className={s.panel}>
          <h2>🏆 Топ-5 найпопулярніших книг</h2>
          {topBooks.length === 0 ? (
            <p className={s.empty}>Даних поки немає.</p>
          ) : (
            <ol className={s.topList}>
              {topBooks.map(({ item, count }, index) => (
                <li key={item.id} className={s.topItem}>
                  <span className={s.rank}>{index + 1}</span>
                  <div className={s.topInfo}>
                    <div className={s.topTitle}>{item.title}</div>
                    <div className={s.muted}>{item.author}</div>
                  </div>
                  <span className={s.badge}>{count} видач</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className={s.panel}>
          <h2>👤 Топ-5 найактивніших відвідувачів</h2>
          {topVisitors.length === 0 ? (
            <p className={s.empty}>Даних поки немає.</p>
          ) : (
            <ol className={s.topList}>
              {topVisitors.map(({ item, count }, index) => (
                <li key={item.id} className={s.topItem}>
                  <span className={s.rank}>{index + 1}</span>
                  <div className={s.topInfo}>
                    <div className={s.topTitle}>{item.fullName}</div>
                    <div className={s.muted}>{item.phone}</div>
                  </div>
                  <span className={s.badge}>{count} карток</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
