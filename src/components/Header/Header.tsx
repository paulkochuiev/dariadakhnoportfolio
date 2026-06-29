import { profile } from '../../data/profile'
import styles from './Header.module.css'

export function Header() {
  return (
    <header className={styles.header}>
      <div className="shell">
        <div className={styles.bar}>
          <span className={styles.name}>{profile.name}</span>
          <nav className={styles.nav}>
            {profile.nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`${styles.link} ${item.active ? styles.active : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <hr className={styles.rule} />
      </div>
    </header>
  )
}
