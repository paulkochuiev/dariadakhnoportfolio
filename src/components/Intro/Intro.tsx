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

        {profile.introGallery.map((item, i) =>
          item.src ? (
            <img
              key={i}
              className={styles.thumb}
              src={item.src}
              alt={item.alt ?? ''}
              style={{
                top: item.top,
                right: item.right,
                width: item.width,
                height: item.height,
              }}
            />
          ) : (
            <span
              key={i}
              className={styles.thumb}
              aria-hidden="true"
              style={{
                top: item.top,
                right: item.right,
                width: item.width,
                height: item.height,
              }}
            />
          ),
        )}
      </div>
    </div>
  )
}
