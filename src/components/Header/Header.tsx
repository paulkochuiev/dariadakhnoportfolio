import { NavLink } from 'react-router-dom'
import { profile } from '../../data/profile'
import styles from './Header.module.css'

const links = [
  { label: 'me', to: '/' },
  { label: 'projects', to: '/projects' },
]

export function Header() {
  return (
    <header className={styles.header}>
      <NavLink to="/" className={styles.wordmark}>
        {profile.name}
      </NavLink>
      <nav className={styles.nav}>
        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            end
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
