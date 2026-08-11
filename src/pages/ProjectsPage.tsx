import { useState, type CSSProperties } from 'react'
import { highlights, projects } from '../data/projects'
import { seo } from '../data/seo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import type { Project } from '../types'
import { ImageSlot } from '../components/ImageSlot/ImageSlot'
import { Masonry } from '../components/Masonry/Masonry'
import { ProjectOverlay } from '../components/ProjectOverlay/ProjectOverlay'
import styles from './ProjectsPage.module.css'

export function ProjectsPage() {
  const [openProject, setOpenProject] = useState<Project | null>(null)
  useDocumentMeta(seo.projects)

  const openBySlug = (slug: string) =>
    setOpenProject(projects.find((p) => p.slug === slug) ?? null)

  return (
    <main className={styles.page}>
      <section className={styles.featured}>
        {/* 340 keeps the three-column width the CSS-column version settled on. */}
        <Masonry minColumnWidth={340}>
          {projects.map((project) => (
            // The whole card is one click target; the title button inside is what
            // the a11y tree announces and what carries the keyboard path.
            <div
              key={project.slug}
              className={styles.featuredItem}
              onClick={() => setOpenProject(project)}
            >
              <div
                className={styles.coverFrame}
                style={{ '--cover-ratio': project.coverRatio } as CSSProperties}
              >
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
        </Masonry>
      </section>

      <hr className={styles.rule} />

      <section className={styles.mosaic}>
        {highlights.map((item) =>
          item.slug ? (
            <button
              key={item.label}
              type="button"
              className={styles.mosaicItem}
              style={{ aspectRatio: item.ratio }}
              onClick={() => openBySlug(item.slug!)}
            >
              <ImageSlot image={item} className={styles.mosaicSlot} />
            </button>
          ) : (
            // No case to open, so no button: the caption is all there is to
            // give, and it stays in the DOM for anyone not using a mouse.
            <figure
              key={item.label}
              className={styles.mosaicItem}
              style={{ aspectRatio: item.ratio }}
            >
              <ImageSlot image={item} className={styles.mosaicSlot} />
              <figcaption className={styles.note}>{item.note}</figcaption>
            </figure>
          ),
        )}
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
