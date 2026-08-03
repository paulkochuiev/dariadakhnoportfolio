import { skillMap } from '../../data/skillMap'
import { useDialog } from '../../hooks/useDialog'
import styles from './SkillMapModal.module.css'

interface SkillMapModalProps {
  onClose: () => void
}

export function SkillMapModal({ onClose }: SkillMapModalProps) {
  const dialogRef = useDialog(onClose)

  return (
    <div
      className={styles.overlay}
      data-testid="skill-map-overlay"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className={styles.card}
        role="dialog"
        aria-modal="true"
        aria-label="skill map"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.head}>
          <span className={styles.title}>skill map</span>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close skill map"
          >
            ×
          </button>
        </div>

        <div className={styles.grid}>
          {skillMap.map((category) => (
            <div key={category.label} className={styles.block}>
              <div className={styles.label} style={{ color: category.color }}>
                {category.label}
              </div>
              <div className={styles.chips}>
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={styles.chip}
                    style={{ background: category.color }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
