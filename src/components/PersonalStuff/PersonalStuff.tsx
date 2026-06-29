import { profile } from '../../data/profile'
import { Section } from '../Section/Section'
import styles from './PersonalStuff.module.css'

export function PersonalStuff() {
  return (
    <div className="shell">
      <Section title="personal stuff">
        <div className={styles.cloud}>
          {profile.pills.map((pill) => (
            <span
              key={pill.label}
              className={styles.pill}
              style={{ marginLeft: pill.offset ?? 0 }}
            >
              {pill.label}
            </span>
          ))}
        </div>
      </Section>
    </div>
  )
}
