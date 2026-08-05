import { profile } from '../../data/profile'
import { ImageSlot } from '../ImageSlot/ImageSlot'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero}>
      <p className={styles.intro}>{profile.intro}</p>

      <div className={styles.portrait}>
        <ImageSlot image={profile.portrait} className={styles.portraitImage} />
      </div>

      {/* Each tile reveals itself on its own hover. */}
      <div className={styles.tiles}>
        {profile.heroTiles.map((tile) => (
          <div key={tile.label} className={styles.tile}>
            {!tile.src ? (
              <>
                <span className={styles.tileFill} />
                <span className={styles.tileLabel}>{tile.label}</span>
              </>
            ) : tile.src.endsWith('.mp4') ? (
              <video
                className={styles.tileMedia}
                src={tile.src}
                aria-label={tile.label}
                autoPlay
                loop
                muted
                playsInline
              />
            ) : (
              <img className={styles.tileMedia} src={tile.src} alt={tile.label} />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
