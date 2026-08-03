import type { ReactNode } from 'react'
import styles from './Section.module.css'

interface SectionProps {
  title: string
  /** Optional link shown at the far right of the heading row. */
  action?: ReactNode
  /** Callers own their top margin and the gap below the rule. */
  className?: string
  children: ReactNode
}

export function Section({ title, action, className, children }: SectionProps) {
  return (
    <section className={className ? `${styles.section} ${className}` : styles.section}>
      <div className={styles.head}>
        <h2 className={styles.heading}>{title}</h2>
        {action}
      </div>
      <hr className={styles.rule} />
      {children}
    </section>
  )
}
