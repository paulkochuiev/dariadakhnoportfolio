import { balance, columnCount, layoutMosaic, parseRatio } from './mosaicLayout'

describe('parseRatio', () => {
  it('reads width over height', () => {
    expect(parseRatio('2400 / 1600')).toBe(1.5)
    expect(parseRatio('16 / 9')).toBeCloseTo(16 / 9)
  })
})

describe('columnCount', () => {
  it('fits as many columns as CSS would', () => {
    // Five 250px columns plus four 13px gaps need exactly 1302px.
    expect(columnCount(1301, 250, 13)).toBe(4)
    expect(columnCount(1302, 250, 13)).toBe(5)
    expect(columnCount(1565, 250, 13)).toBe(6)
  })

  it('never drops below one column', () => {
    expect(columnCount(100, 250, 13)).toBe(1)
  })
})

describe('balance', () => {
  it('keeps the original order, column after column', () => {
    const columns = balance([1, 1, 1, 1, 1, 1], 3, 0)
    expect(columns).toEqual([
      [0, 1],
      [2, 3],
      [4, 5],
    ])
  })

  it('finds the shortest tallest column', () => {
    // 3 + 1 | 2 + 2 beats 3 | 1 + 2 + 2.
    expect(balance([3, 1, 2, 2], 2, 0)).toEqual([
      [0, 1],
      [2, 3],
    ])
  })

  it('returns empty columns for nothing', () => {
    expect(balance([], 3, 0)).toEqual([[], [], []])
  })
})

describe('layoutMosaic', () => {
  it('leaves the first batch exactly as balancing put it', () => {
    const first = [3, 1, 2, 2]
    const columns = layoutMosaic(first, [5, 5], 2, 0)
    const firstOnly = columns.map((column) => column.filter((i) => i < first.length))
    expect(firstOnly).toEqual(balance(first, 2, 0))
  })

  it('drops each new item into the shortest column', () => {
    // Columns end at 4 and 3, so the first new item fills the right one.
    const columns = layoutMosaic([3, 1, 1, 2], [2, 2], 2, 0)
    expect(columns).toEqual([
      [0, 1, 5],
      [2, 3, 4],
    ])
  })
})
