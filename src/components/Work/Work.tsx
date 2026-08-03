import { Link } from 'react-router-dom'
import { work } from '../../data/work'
import type { BrandMark } from '../../types'
import { ImageSlot } from '../ImageSlot/ImageSlot'
import { Section } from '../Section/Section'
import { GroweMark, SelzyMark } from './marks'
import styles from './Work.module.css'

const marks: Record<BrandMark, () => React.ReactElement> = {
  growe: GroweMark,
  selzy: SelzyMark,
}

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
        {work.map((place) => {
          const Mark = place.mark ? marks[place.mark] : null

          return (
            <a
              key={place.name}
              className={styles.card}
              href={place.href}
              target="_blank"
              rel="noreferrer"
              aria-label={place.name}
            >
              {Mark ? (
                <div className={`${styles.images} ${styles[place.mark!]}`}>
                  <Mark />
                </div>
              ) : (
                <div className={styles.images}>
                  {place.images.map((image) => (
                    <ImageSlot
                      key={image.label}
                      image={image}
                      className={styles.image}
                    />
                  ))}
                </div>
              )}

              <span className={styles.name}>{place.name}</span>
              <p className={styles.blurb}>{place.blurb}</p>
            </a>
          )
        })}
      </div>
    </Section>
  )
}
