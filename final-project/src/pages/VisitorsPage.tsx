import { useMemo, useState } from "react"
import { ErrorState } from "../components/ErrorState"
import { LoadingState } from "../components/LoadingState"
import { TableToolbar } from "../components/TableToolbar"
import type { SortOption } from "../components/TableToolbar"
import { VisitorFormDialog } from "../components/VisitorFormDialog"
import { useLibraryData } from "../hooks/useLibraryData"
import { useAddVisitor, useUpdateVisitor } from "../hooks/useLibraryMutations"
import { useListParams } from "../hooks/useListParams"
import s from "../styles/ui.module.css"
import type { Visitor } from "../types/library.types"

const VISITOR_SORTS = ["id", "fullName"] as const

const SORT_OPTIONS: SortOption[] = [
  { value: "id", label: "За ID" },
  { value: "fullName", label: "За ПІБ" },
]

export function VisitorsPage() {
  const { visitors, isPending, isError, error, refetch } = useLibraryData()
  const addVisitor = useAddVisitor()
  const updateVisitor = useUpdateVisitor()
  const { q, sort, setQ, setSort } = useListParams(VISITOR_SORTS, "id")

  const [editing, setEditing] = useState<Visitor | "new" | null>(null)

  const visibleVisitors = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const filtered = needle
      ? visitors.filter(
          (v) =>
            v.fullName.toLowerCase().includes(needle) ||
            v.phone.toLowerCase().includes(needle),
        )
      : visitors

    return [...filtered].sort((a, b) =>
      sort === "fullName"
        ? a.fullName.localeCompare(b.fullName, "uk")
        : a.id.localeCompare(b.id, undefined, { numeric: true }),
    )
  }, [visitors, q, sort])

  if (isError) return <ErrorState error={error} onRetry={refetch} />
  if (isPending) return <LoadingState />

  return (
    <section>
      <div className={s.pageHead}>
        <h1 className={s.h1}>Відвідувачі</h1>
        <button
          type="button"
          className={`${s.btn} ${s.btnPrimary}`}
          onClick={() => setEditing("new")}
        >
          + Додати відвідувача
        </button>
      </div>

      <TableToolbar
        q={q}
        sort={sort}
        sortOptions={SORT_OPTIONS}
        searchPlaceholder="Пошук за ПІБ або телефоном…"
        onQueryChange={setQ}
        onSortChange={setSort}
      />

      {visibleVisitors.length === 0 ? (
        <div className={`${s.tableWrap} ${s.empty}`}>
          {visitors.length === 0
            ? "Список відвідувачів порожній."
            : "За вашим запитом нічого не знайдено."}
        </div>
      ) : (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>ПІБ</th>
                <th>Телефон</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {visibleVisitors.map((visitor) => (
                <tr key={visitor.id}>
                  <td>{visitor.id}</td>
                  <td>{visitor.fullName}</td>
                  <td>{visitor.phone}</td>
                  <td>
                    <button
                      type="button"
                      className={`${s.btn} ${s.iconBtn}`}
                      aria-label={`Редагувати ${visitor.fullName}`}
                      onClick={() => setEditing(visitor)}
                    >
                      ✏️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing !== null && (
        <VisitorFormDialog
          visitor={editing === "new" ? undefined : editing}
          onClose={() => setEditing(null)}
          onSubmit={(values) =>
            editing === "new"
              ? addVisitor.mutateAsync(values)
              : updateVisitor.mutateAsync({ id: editing.id, values })
          }
        />
      )}
    </section>
  )
}
