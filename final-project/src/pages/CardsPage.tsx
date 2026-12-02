import { useMemo, useState } from "react"
import { ErrorState } from "../components/ErrorState"
import { LoadingState } from "../components/LoadingState"
import { NewCardDialog } from "../components/NewCardDialog"
import { TableToolbar } from "../components/TableToolbar"
import type { SortOption } from "../components/TableToolbar"
import { useLibraryData } from "../hooks/useLibraryData"
import { useBorrowBook, useReturnBook } from "../hooks/useLibraryMutations"
import { useListParams } from "../hooks/useListParams"
import s from "../styles/ui.module.css"
import type { Book, Visitor } from "../types/library.types"
import { formatDate } from "../utils/date"
import { getErrorMessage } from "../utils/errors"

const CARD_SORTS = ["borrowDate", "returnDate", "visitor", "book"] as const

const SORT_OPTIONS: SortOption[] = [
  { value: "borrowDate", label: "За датою видачі (нові спочатку)" },
  { value: "returnDate", label: "За датою повернення (неповернені спочатку)" },
  { value: "visitor", label: "За відвідувачем" },
  { value: "book", label: "За книгою" },
]

const UNKNOWN_VISITOR = "— видалений відвідувач —"
const UNKNOWN_BOOK = "— видалена книга —"

export function CardsPage() {
  const { books, visitors, cards, isPending, isError, error, refetch } = useLibraryData()
  const borrowBook = useBorrowBook()
  const returnBook = useReturnBook()
  const { q, sort, setQ, setSort } = useListParams(CARD_SORTS, "borrowDate")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const rows = useMemo(() => {
    const visitorById = new Map(visitors.map((v): [string, Visitor] => [v.id, v]))
    const bookById = new Map(books.map((b): [string, Book] => [b.id, b]))

    const needle = q.trim().toLowerCase()

    const enriched = cards.map((card) => ({
      card,
      visitorName: visitorById.get(card.visitorId)?.fullName ?? UNKNOWN_VISITOR,
      bookTitle: bookById.get(card.bookId)?.title ?? UNKNOWN_BOOK,
    }))

    const filtered = needle
      ? enriched.filter(
          (r) =>
            r.visitorName.toLowerCase().includes(needle) ||
            r.bookTitle.toLowerCase().includes(needle),
        )
      : enriched

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "returnDate":
          // неповернені (null) — першими
          return (a.card.returnDate ?? "").localeCompare(b.card.returnDate ?? "")
        case "visitor":
          return a.visitorName.localeCompare(b.visitorName, "uk")
        case "book":
          return a.bookTitle.localeCompare(b.bookTitle, "uk")
        default:
          return b.card.borrowDate.localeCompare(a.card.borrowDate)
      }
    })
  }, [books, visitors, cards, q, sort])

  if (isError) return <ErrorState error={error} onRetry={refetch} />
  if (isPending) return <LoadingState />

  return (
    <section>
      <div className={s.pageHead}>
        <h1 className={s.h1}>Картки видачі</h1>
        <button
          type="button"
          className={`${s.btn} ${s.btnPrimary}`}
          onClick={() => setIsDialogOpen(true)}
        >
          + Нова картка
        </button>
      </div>

      {returnBook.isError && (
        <p className={s.notice} role="alert">
          {getErrorMessage(returnBook.error)}
        </p>
      )}

      <TableToolbar
        q={q}
        sort={sort}
        sortOptions={SORT_OPTIONS}
        searchPlaceholder="Пошук за відвідувачем або книгою…"
        onQueryChange={setQ}
        onSortChange={setSort}
      />

      {rows.length === 0 ? (
        <div className={`${s.tableWrap} ${s.empty}`}>
          {cards.length === 0 ? "Карток видачі ще немає." : "За вашим запитом нічого не знайдено."}
        </div>
      ) : (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Відвідувач</th>
                <th>Книга</th>
                <th>Borrow Date</th>
                <th>Return Date</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ card, visitorName, bookTitle }) => (
                <tr key={card.id}>
                  <td>{card.id}</td>
                  <td>{visitorName}</td>
                  <td>{bookTitle}</td>
                  <td>{formatDate(card.borrowDate)}</td>
                  <td>
                    {card.returnDate === null ? (
                      <button
                        type="button"
                        className={`${s.btn} ${s.iconBtn}`}
                        title="Повернути книгу"
                        aria-label={`Повернути книгу «${bookTitle}»`}
                        disabled={returnBook.isPending && returnBook.variables === card.id}
                        onClick={() => returnBook.mutate(card.id)}
                      >
                        {returnBook.isPending && returnBook.variables === card.id ? "…" : "↩"}
                      </button>
                    ) : (
                      formatDate(card.returnDate)
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isDialogOpen && (
        <NewCardDialog
          visitors={visitors}
          books={books}
          onClose={() => setIsDialogOpen(false)}
          onSubmit={({ visitorId, bookId }) => borrowBook.mutateAsync({ visitorId, bookId })}
        />
      )}
    </section>
  )
}
