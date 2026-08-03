import { profile } from '../../data/profile'
import { Section } from '../Section/Section'
import styles from './Skills.module.css'

interface SkillsProps {
  onOpenSkillMap: () => void
}

export function Skills({ onOpenSkillMap }: SkillsProps) {
  return (
    <Section
      title="skills"
      className={styles.section}
      action={
        <button type="button" className={styles.mapLink} onClick={onOpenSkillMap}>
          skill map ↗
        </button>
      }
    >
      <div className={styles.grid}>
        <div className={styles.group}>
          <span className={styles.label}>What I Actually Do</span>
          <div className={styles.columns}>
            {profile.whatIDo.map((column, i) => (
              <ul key={i} className={`${styles.list} ${styles.nowrap}`}>
                {column.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className={`${styles.group} ${styles.divided}`}>
          <span className={`${styles.label} ${styles.labelNarrow}`}>How I Work</span>
          <ul className={`${styles.list} ${styles.sentences}`}>
            {profile.howIWork.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
