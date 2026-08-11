import { useState } from 'react'
import type { ImageRef } from '../../types'
import { SoundVideo } from '../SoundVideo/SoundVideo'
import styles from './ImageSlot.module.css'

interface ImageSlotProps {
  image: ImageRef
  /** Sizing always comes from the caller. */
  className?: string
}

export function ImageSlot({ image, className }: ImageSlotProps) {
  const [loaded, setLoaded] = useState(false)

  const base = className ? `${styles.slot} ${className}` : styles.slot
  // The shimmer sits on the element's own background, so the media covers it the
  // moment it paints. An empty slot is a permanent state, not a pending one.
  const pending = loaded ? base : `${base} ${styles.loading}`
  const done = () => setLoaded(true)

  // Only the AI case has a soundtrack worth offering, and it brings its own
  // controls; the skeleton belongs to the plain loops below.
  if (image.src?.endsWith('.mp4') && image.sound) {
    return <SoundVideo src={image.src} label={image.label} className={className} />
  }

  // Long animations ship as video — the same artwork as a GIF costs tens of MB.
  if (image.src?.endsWith('.mp4')) {
    return (
      <video
        className={pending}
        src={image.src}
        aria-label={image.label}
        onLoadedData={done}
        onError={done}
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
        className={pending}
        src={image.src}
        alt={image.label}
        width={image.width}
        height={image.height}
        // A cached image can finish decoding before onLoad is attached, and the
        // event never replays — so catch that case on mount.
        ref={(node) => {
          if (node?.complete) setLoaded(true)
        }}
        onLoad={done}
        onError={done}
      />
    )
  }

  return (
    <span className={base}>
      <span className={styles.label}>{image.label}</span>
    </span>
  )
}
