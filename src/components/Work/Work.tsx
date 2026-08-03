import { Link } from 'react-router-dom'
import { work } from '../../data/work'
import { ImageSlot } from '../ImageSlot/ImageSlot'
import { Section } from '../Section/Section'
import styles from './Work.module.css'

export function Work() {
  return (
    <Section
      title="where I’ve worked"
      action={
        <Link to="/projects" className={styles.projectsLink}>
          case studies live in projects →
        </Link>
      }
    >
      <div className={styles.grid}>
        {work.map((place) => (
          <a
            key={place.name}
            className={styles.card}
            href={place.href}
            target="_blank"
            rel="noreferrer"
            aria-label={place.name}
          >
            <div className={styles.media}>
              <div
                className={`${styles.layer} ${place.logoBackground ? styles.logo : ''}`}
                style={
                  place.logoBackground
                    ? { background: place.logoBackground }
                    : undefined
                }
              >
                <ImageSlot image={place.image} className={styles.fill} />
              </div>

              <div className={`${styles.layer} ${styles.onHover}`}>
                <ImageSlot image={place.hoverImage} className={styles.fill} />
              </div>
            </div>

            <span className={styles.name}>{place.name}</span>
            <p className={styles.blurb}>{place.blurb}</p>
          </a>
        ))}
      </div>
    </Section>
  )
}
