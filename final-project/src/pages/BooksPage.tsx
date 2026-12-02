import { useMemo, useState } from "react"
import { BookFormDialog } from "../components/BookFormDialog"
import { ConfirmDialog } from "../components/ConfirmDialog"
import { ErrorState } from "../components/ErrorState"
import { LoadingState } from "../components/LoadingState"
import { TableToolbar } from "../components/TableToolbar"
import type { SortOption } from "../components/TableToolbar"
import { useLibraryData } from "../hooks/useLibraryData"
import {
  useAddBook,
  useDeleteBook,
  useUpdateBook,
} from "../hooks/useLibraryMutations"
import { useListParams } from "../hooks/useListParams"
import s from "../styles/ui.module.css"
import type { Book } from "../types/library.types"
import { getErrorMessage } from "../utils/errors"

const BOOK_SORTS = ["title", "author", "copies"] as const

const SORT_OPTIONS: SortOption[] = [
  { value: "title", label: "За назвою" },
  { value: "author", label: "За автором" },
  { value: "copies", label: "За кількістю примірників" },
]

export function BooksPage() {
  const { books, cards, isPending, isError, error, refetch } = useLibraryData()
  const addBook = useAddBook()
  const updateBook = useUpdateBook()
  const deleteBook = useDeleteBook()
  const { q, sort, setQ, setSort } = useListParams(BOOK_SORTS, "title")

  // "new" — створення, Book — редагування, null — модалка закрита
  const [editing, setEditing] = useState<Book | "new" | null>(null)
  const [deleting, setDeleting] = useState<Book | null>(null)

  const visibleBooks = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const filtered = needle
      ? books.filter((b) =>
          [b.title, b.author, b.publisher].some((field) =>
            field.toLowerCase().includes(needle),
          ),
        )
      : books

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "author":
          return a.author.localeCompare(b.author, "uk")
        case "copies":
          return b.copies - a.copies
        default:
          return a.title.localeCompare(b.title, "uk")
      }
    })
  }, [books, q, sort])

  const activeLoans = deleting
    ? cards.filter((c) => c.bookId === deleting.id && c.returnDate === null).length
    : 0

  if (isError) return <ErrorState error={error} onRetry={refetch} />
  if (isPending) return <LoadingState />

  return (
    <section>
      <div className={s.pageHead}>
        <h1 className={s.h1}>Книги</h1>
        <button
          type="button"
          className={`${s.btn} ${s.btnPrimary}`}
          onClick={() => setEditing("new")}
        >
          + Додати книгу
        </button>
      </div>

      <TableToolbar
        q={q}
        sort={sort}
        sortOptions={SORT_OPTIONS}
        searchPlaceholder="Пошук за назвою, автором або видавництвом…"
        onQueryChange={setQ}
        onSortChange={setSort}
      />

      {visibleBooks.length === 0 ? (
        <div className={`${s.tableWrap} ${s.empty}`}>
          {books.length === 0 ? "Список книг порожній." : "За вашим запитом нічого не знайдено."}
        </div>
      ) : (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Назва</th>
                <th>Автор</th>
                <th>Рік</th>
                <th>Видавництво</th>
                <th>Сторінок</th>
                <th>Примірників</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {visibleBooks.map((book) => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.year}</td>
                  <td>{book.publisher}</td>
                  <td>{book.pages}</td>
                  <td className={book.copies === 0 ? s.zero : undefined}>{book.copies}</td>
                  <td>
                    <div className={s.rowActions}>
                      <button
                        type="button"
                        className={`${s.btn} ${s.iconBtn}`}
                        aria-label={`Редагувати «${book.title}»`}
                        onClick={() => setEditing(book)}
                      >
                        ✏️
                      </button>
                      <button
                        type="button"
                        className={`${s.btn} ${s.iconBtn}`}
                        aria-label={`Видалити «${book.title}»`}
                        onClick={() => setDeleting(book)}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing !== null && (
        <BookFormDialog
          book={editing === "new" ? undefined : editing}
          onClose={() => setEditing(null)}
          onSubmit={(values) =>
            editing === "new"
              ? addBook.mutateAsync(values)
              : updateBook.mutateAsync({ id: editing.id, values })
          }
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Видалити книгу?"
          confirmLabel="Видалити"
          confirmDisabled={activeLoans > 0}
          isPending={deleteBook.isPending}
          error={deleteBook.isError ? getErrorMessage(deleteBook.error) : null}
          onCancel={() => {
            deleteBook.reset()
            setDeleting(null)
          }}
          onConfirm={() =>
            deleteBook.mutate(deleting.id, { onSuccess: () => setDeleting(null) })
          }
        >
          <p>
            Ви збираєтесь видалити книгу <strong>«{deleting.title}»</strong>.
          </p>
          {activeLoans > 0 && (
            <p className={s.notice}>
              Цю книгу зараз видано (активних карток: {activeLoans}). Спочатку оформіть
              її повернення на сторінці «Картки».
            </p>
          )}
        </ConfirmDialog>
      )}
    </section>
  )
}
