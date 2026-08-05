import type { CSSProperties } from 'react'
import type { Project } from '../../types'
import { useDialog } from '../../hooks/useDialog'
import { ImageSlot } from '../ImageSlot/ImageSlot'
import styles from './ProjectOverlay.module.css'

interface ProjectOverlayProps {
  project: Project
  onClose: () => void
}

export function ProjectOverlay({ project, onClose }: ProjectOverlayProps) {
  const dialogRef = useDialog(onClose)

  return (
    <div
      ref={dialogRef}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div className={styles.bar}>
        <span className={styles.barTitle}>{project.title}</span>
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Close project"
        >
          ×
        </button>
      </div>

      <div className={styles.body}>
        <h2 className={styles.title}>{project.title}</h2>

        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span
              key={tag.label}
              className={styles.tag}
              style={{ '--hover-bg': tag.hoverBg } as CSSProperties}
            >
              {tag.label}
            </span>
          ))}
        </div>

        {project.about?.map((paragraph) => (
          <p key={paragraph} className={styles.about}>
            {paragraph}
          </p>
        ))}

        <div className={styles.deck}>
          {project.slots.map((slot) => (
            <ImageSlot key={slot.label} image={slot} className={styles.slot} />
          ))}
        </div>
      </div>
    </div>
  )
}
