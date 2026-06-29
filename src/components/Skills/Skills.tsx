import { profile } from '../../data/profile'
import { Section } from '../Section/Section'
import styles from './Skills.module.css'

export function Skills() {
  const half = Math.ceil(profile.whatIDo.length / 2)
  const doColumns = [profile.whatIDo.slice(0, half), profile.whatIDo.slice(half)]

  return (
    <div className="shell">
      <Section title="skills">
        <div className={styles.grid}>
          <div className={styles.group}>
            <span className={styles.label}>What I Actually Do</span>
            <div className={styles.lists}>
              {doColumns.map((col, i) => (
                <ul key={i} className={styles.list}>
                  {col.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className={styles.group}>
            <span className={styles.label}>How I Work</span>
            <ul className={styles.list}>
              {profile.howIWork.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </div>
  )
}
