import s from "../styles/ui.module.css"

const SKELETON_ROWS = 6

/** Скелетон таблиці на час завантаження даних. */
export function LoadingState() {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <p className={s.muted}>Завантаження даних…</p>
      <div className={s.tableWrap}>
        {Array.from({ length: SKELETON_ROWS }, (_, i) => (
          <div key={i} className={s.skeletonRow}>
            <span className={`${s.skeleton} ${s.skeletonShort}`} />
            <span className={`${s.skeleton} ${s.skeletonLong}`} />
            <span className={`${s.skeleton} ${s.skeletonMid}`} />
          </div>
        ))}
      </div>
    </div>
  )
}
