/** Генерує наступний числовий id (у вигляді рядка) на основі наявних записів. */
export function nextId(items: ReadonlyArray<{ id: string }>): string {
  const max = items.reduce((acc, item) => {
    const n = Number(item.id)
    return Number.isFinite(n) && n > acc ? n : acc
  }, 0)
  return String(max + 1)
}
