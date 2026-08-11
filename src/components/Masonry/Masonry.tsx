import {
  Children,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import styles from './Masonry.module.css'

/**
 * Deals items across columns one at a time, so they read left to right in the
 * order they were written. CSS multi-column would fill a whole column first,
 * which puts the second card at the bottom of the first column and leaves the
 * middle one short.
 */
export function toColumns<T>(items: T[], count: number): T[][] {
  return Array.from({ length: count }, (_, column) =>
    items.filter((_, i) => i % count === column),
  )
}

interface MasonryProps {
  /** Narrowest a column may get before one is dropped. */
  minColumnWidth: number
  className?: string
  children: ReactNode
}

export function Masonry({ minColumnWidth, className, children }: MasonryProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(1)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return

    const measure = () => {
      const gap = parseFloat(getComputedStyle(el).gap) || 0
      const fits = Math.floor((el.clientWidth + gap) / (minColumnWidth + gap))
      setCount(Math.max(1, fits))
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [minColumnWidth])

  const columns = toColumns(Children.toArray(children), count)

  return (
    <div ref={ref} className={className ? `${styles.grid} ${className}` : styles.grid}>
      {columns.map((column, i) => (
        <div key={i} data-masonry-column className={styles.column}>
          {column}
        </div>
      ))}
    </div>
  )
}
