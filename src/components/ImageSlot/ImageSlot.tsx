import type { ImageRef } from '../../types'
import styles from './ImageSlot.module.css'

interface ImageSlotProps {
  image: ImageRef
  /** Sizing always comes from the caller. */
  className?: string
}

export function ImageSlot({ image, className }: ImageSlotProps) {
  const classes = className ? `${styles.slot} ${className}` : styles.slot

  // Long animations ship as video — the same artwork as a GIF costs tens of MB.
  if (image.src?.endsWith('.mp4')) {
    return (
      <video
        className={classes}
        src={image.src}
        aria-label={image.label}
        autoPlay
        loop
        muted
        playsInline
      />
    )
  }

  // width/height give the browser an aspect ratio to reserve before the bytes
  // land; CSS `height: auto` then scales it back to the column width.
  if (image.src) {
    return (
      <img
        className={classes}
        src={image.src}
        alt={image.label}
        width={image.width}
        height={image.height}
      />
    )
  }

  return (
    <span className={classes}>
      <span className={styles.label}>{image.label}</span>
    </span>
  )
}
