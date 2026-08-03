import { profile } from '../../data/profile'
import { Section } from '../Section/Section'
import styles from './PersonalStuff.module.css'

export function PersonalStuff() {
  return (
    <Section title="personal stuff">
      <div className={styles.cloud}>
        {profile.personal.map((chip) => (
          <span
            key={chip.label}
            className={styles.chip}
            style={{ marginTop: chip.marginTop, marginLeft: chip.marginLeft }}
          >
            {chip.label}
          </span>
        ))}
      </div>
    </Section>
  )
}
