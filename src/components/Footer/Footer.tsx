import type { CSSProperties } from 'react'
import { profile } from '../../data/profile'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.head}>
        <h2 className={styles.heading}>let’s talk</h2>
        <div className={styles.rule} />
        <div className={styles.wave}>👋</div>
      </div>

      <div className={styles.row}>
        {profile.contacts.map((contact) => (
          <a
            key={contact.label}
            className={styles.button}
            href={contact.href}
            target={contact.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            download={contact.download}
            style={
              {
                '--hover-bg': contact.hoverBg,
                '--hover-fg': contact.hoverFg ?? '#fff',
              } as CSSProperties
            }
          >
            {contact.label}
          </a>
        ))}

        <a className={styles.phone} href={profile.phone.href}>
          {profile.phone.label}
        </a>
      </div>
    </footer>
  )
}
