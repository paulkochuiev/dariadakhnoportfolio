import { profile } from '../../data/profile'
import styles from './Intro.module.css'

export function Intro() {
  return (
    <div className="shell">
      <div className={styles.intro}>
        <p className={styles.text}>
          {profile.intro.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <img
          className={styles.portrait}
          src={profile.portrait.src}
          alt={profile.portrait.alt}
        />
      </div>
    </div>
  )
}
