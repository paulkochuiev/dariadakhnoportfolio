import { useRef, useState } from 'react'
import styles from './SoundVideo.module.css'

interface SoundVideoProps {
  src: string
  label: string
  /** Sizing comes from the caller, same contract as ImageSlot. */
  className?: string
}

/**
 * A deck video that offers its soundtrack. It always starts muted — autoplay
 * with audio is blocked outright — and says so on the control until the viewer
 * turns sound on, so the offer never has to be discovered.
 */
export function SoundVideo({ src, label, className }: SoundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  const toggle = () => {
    const node = ref.current
    if (!node) return

    const next = !node.muted
    // One soundtrack at a time: scrolling between films should not stack them.
    if (!next) {
      for (const other of document.querySelectorAll('video')) {
        if (other !== node) other.muted = true
      }
    }
    node.muted = next
    setMuted(next)
  }

  return (
    <div className={className ? `${styles.frame} ${className}` : styles.frame}>
      <video
        ref={ref}
        className={styles.video}
        src={src}
        aria-label={label}
        autoPlay
        loop
        muted
        playsInline
      />

      <button
        type="button"
        className={styles.control}
        onClick={toggle}
        aria-label={muted ? 'Turn on sound' : 'Turn off sound'}
      >
        <span aria-hidden="true">{muted ? '🔇' : '🔊'}</span>
        {muted && <span className={styles.prompt}>Turn on sound</span>}
      </button>
    </div>
  )
}
