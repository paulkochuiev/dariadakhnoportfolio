import type { ReactNode } from 'react'
import styles from './Section.module.css'

interface SectionProps {
  title: string
  children: ReactNode
}

export function Section({ title, children }: SectionProps) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{title}</h2>
      <hr className={styles.rule} />
      {children}
    </section>
  )
}
