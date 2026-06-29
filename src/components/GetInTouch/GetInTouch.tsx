import { profile } from '../../data/profile'
import { Section } from '../Section/Section'
import styles from './GetInTouch.module.css'

export function GetInTouch() {
  return (
    <div className="shell">
      <div className={styles.wrap}>
        <Section title="get in touch!">
          <div className={styles.row}>
            <div className={styles.buttons}>
              {profile.contacts.map((contact) => (
                <a
                  key={contact.label}
                  className={styles.button}
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  {contact.label}
                </a>
              ))}
            </div>
            <span className={styles.mark} aria-hidden="true">
              DD
            </span>
          </div>
        </Section>
      </div>
    </div>
  )
}
