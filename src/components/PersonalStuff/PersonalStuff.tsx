import { profile } from '../../data/profile'
import { Section } from '../Section/Section'
import styles from './PersonalStuff.module.css'

export function PersonalStuff() {
  return (
    <Section title="personal stuff">
      <div className={styles.cloud}>
        {profile.personal.map((chip, i) => (
          <span
            key={chip.label}
            className={styles.float}
            style={{
              marginTop: chip.marginTop,
              marginLeft: chip.marginLeft,
              // Negative delay starts each chip mid-cycle, so they drift
              // out of step instead of bobbing in unison.
              animationDelay: `${-i * 0.9}s`,
            }}
          >
            <span className={styles.chip}>{chip.label}</span>
          </span>
        ))}
      </div>
    </Section>
  )
}
