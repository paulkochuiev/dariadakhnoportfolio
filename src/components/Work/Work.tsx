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
          <div key={place.name}>
            <div className={styles.images}>
              {place.images.map((image) => (
                <ImageSlot key={image.label} image={image} className={styles.image} />
              ))}
            </div>
            <a
              className={styles.name}
              href={place.href}
              target="_blank"
              rel="noreferrer"
            >
              {place.name}
            </a>
            <p className={styles.blurb}>{place.blurb}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
