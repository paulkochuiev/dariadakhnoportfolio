/**
 * Column layout for the highlights mosaic.
 *
 * The first batch is placed the way CSS `columns` with balancing places it:
 * in order, top to bottom, one column after another, at the smallest column
 * height that fits everything. That keeps the original mosaic exactly where it
 * was. Later batches are then dropped one by one into whichever column is
 * currently shortest, so they fill the ragged bottom instead of starting a new
 * block under the tallest column.
 */

/** '2400 / 1600' → 1.5 (width over height). */
export function parseRatio(ratio: string): number {
  const [w, h] = ratio.split('/').map((n) => parseFloat(n))
  return h ? w / h : w
}

/** Same rule CSS uses to turn `columns: <width>` into a count. */
export function columnCount(
  containerWidth: number,
  columnWidth: number,
  gap: number,
): number {
  return Math.max(1, Math.floor((containerWidth + gap) / (columnWidth + gap)))
}

/** Splits items, in order, into `count` runs no taller than `limit`. */
function fill(heights: number[], count: number, gap: number, limit: number) {
  const columns: number[][] = [[]]
  let used = 0
  heights.forEach((h, i) => {
    const column = columns[columns.length - 1]
    const next = column.length ? used + gap + h : h
    if (column.length && next > limit) {
      columns.push([i])
      used = h
    } else {
      column.push(i)
      used = next
    }
  })
  return columns.length <= count ? columns : null
}

/**
 * Indices of `heights` split into `count` consecutive runs with the shortest
 * possible tallest run — CSS column balancing.
 */
export function balance(heights: number[], count: number, gap: number): number[][] {
  const empty = () => Array.from({ length: count }, () => [] as number[])
  if (!heights.length) return empty()

  let lo = Math.max(...heights)
  let hi = heights.reduce((sum, h) => sum + h, 0) + gap * (heights.length - 1)
  for (let step = 0; step < 60 && hi - lo > 0.01; step++) {
    const mid = (lo + hi) / 2
    if (fill(heights, count, gap, mid)) hi = mid
    else lo = mid
  }

  const columns = fill(heights, count, gap, hi) ?? [heights.map((_, i) => i)]
  const result = empty()
  columns.forEach((column, i) => (result[i] = column))
  return result
}

/**
 * Indices into `[...first, ...rest]`, grouped by column. `first` is balanced
 * as CSS would; each item of `rest` goes to the shortest column at that moment
 * (leftmost on a tie).
 */
export function layoutMosaic(
  first: number[],
  rest: number[],
  count: number,
  gap: number,
): number[][] {
  const columns = balance(first, count, gap)
  const height = columns.map((column) =>
    column.reduce((sum, i) => sum + first[i] + gap, 0),
  )

  rest.forEach((h, j) => {
    const shortest = height.indexOf(Math.min(...height))
    columns[shortest].push(first.length + j)
    height[shortest] += h + gap
  })

  return columns
}
