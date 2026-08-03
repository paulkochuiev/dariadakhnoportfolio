import type { ImageRef } from '../../types'
import styles from './ImageSlot.module.css'

interface ImageSlotProps {
  image: ImageRef
  /** Sizing always comes from the caller. */
  className?: string
}

export function ImageSlot({ image, className }: ImageSlotProps) {
  const classes = className ? `${styles.slot} ${className}` : styles.slot

  if (image.src) {
    return <img className={classes} src={image.src} alt={image.label} />
  }

  return (
    <span className={classes}>
      <span className={styles.label}>{image.label}</span>
    </span>
  )
}
