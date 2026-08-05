import { useState, type CSSProperties } from 'react'
import { mosaic, projects } from '../data/projects'
import type { Project } from '../types'
import { ImageSlot } from '../components/ImageSlot/ImageSlot'
import { ProjectOverlay } from '../components/ProjectOverlay/ProjectOverlay'
import styles from './ProjectsPage.module.css'

export function ProjectsPage() {
  const [openProject, setOpenProject] = useState<Project | null>(null)

  return (
    <main className={styles.page}>
      <section className={styles.featured}>
        {projects.map((project) => (
          // The whole card is one click target; the title button inside is what
          // the a11y tree announces and what carries the keyboard path.
          <div
            key={project.slug}
            className={styles.featuredItem}
            onClick={() => setOpenProject(project)}
          >
            <div className={styles.coverFrame}>
              <ImageSlot image={project.cover} className={styles.cover} />
              <ImageSlot
                image={project.coverHover}
                className={`${styles.cover} ${styles.coverOnHover}`}
              />
            </div>

            <h3 className={styles.title}>
              <button
                type="button"
                className={styles.titleButton}
                aria-label={project.title}
              >
                {project.titleLines[0]}
                <br />
                {project.titleLines[1]}
              </button>
            </h3>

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
          </div>
        ))}
      </section>

      <hr className={styles.rule} />

      <section className={styles.mosaic}>
        {mosaic.map((item) => (
          <div
            key={item.label}
            className={styles.mosaicItem}
            style={{ height: item.height }}
          >
            <ImageSlot image={item} className={styles.mosaicSlot} />
          </div>
        ))}
      </section>

      {openProject && (
        <ProjectOverlay
          project={openProject}
          onClose={() => setOpenProject(null)}
        />
      )}
    </main>
  )
}
