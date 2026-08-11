import { render, screen } from '@testing-library/react'
import { Masonry, toColumns } from './Masonry'

describe('toColumns', () => {
  // Reading order is the point: card 2 belongs top-middle, not bottom-left.
  // CSS multi-column fills a column at a time and puts it in the wrong place.
  it('deals items across the columns in reading order', () => {
    expect(toColumns(['a', 'b', 'c', 'd', 'e'], 3)).toEqual([
      ['a', 'd'],
      ['b', 'e'],
      ['c'],
    ])
  })

  it('leaves the short column at the end, never in the middle', () => {
    const columns = toColumns([1, 2, 3, 4, 5], 3)
    const lengths = columns.map((c) => c.length)

    expect(lengths).toEqual([...lengths].sort((a, b) => b - a))
  })

  it('collapses to a single column when only one fits', () => {
    expect(toColumns(['a', 'b', 'c'], 1)).toEqual([['a', 'b', 'c']])
  })

  it('never returns more columns than it was asked for', () => {
    expect(toColumns(['a', 'b'], 4)).toHaveLength(4)
  })

  it('survives being handed nothing', () => {
    expect(toColumns([], 3)).toEqual([[], [], []])
  })
})

describe('Masonry', () => {
  it('renders every child', () => {
    render(
      <Masonry minColumnWidth={260}>
        <p>first</p>
        <p>second</p>
        <p>third</p>
      </Masonry>,
    )

    for (const text of ['first', 'second', 'third']) {
      expect(screen.getByText(text)).toBeInTheDocument()
    }
  })

  // jsdom reports zero width and has no ResizeObserver; one column is the
  // honest answer there, and the markup still has to come out intact.
  it('falls back to one column when it cannot measure', () => {
    const { container } = render(
      <Masonry minColumnWidth={260}>
        <p>only</p>
      </Masonry>,
    )

    expect(container.querySelectorAll('[data-masonry-column]')).toHaveLength(1)
  })
})
