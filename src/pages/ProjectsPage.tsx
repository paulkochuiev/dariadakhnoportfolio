import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { highlights, moreHighlights, projects } from '../data/projects'
import { seo } from '../data/seo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import type { Highlight, Project } from '../types'
import { ImageSlot } from '../components/ImageSlot/ImageSlot'
import { Masonry } from '../components/Masonry/Masonry'
import { ProjectOverlay } from '../components/ProjectOverlay/ProjectOverlay'
import { columnCount, layoutMosaic, parseRatio } from './mosaicLayout'
import styles from './ProjectsPage.module.css'

/** Mirrors `.mosaic` in the stylesheet: clamp(150px, 21vw, 250px), 13px gap. */
const MOSAIC_GAP = 13
const mosaicColumnWidth = () =>
  Math.min(250, Math.max(150, window.innerWidth * 0.21))

/**
 * Column groups for the mosaic. `highlights` keeps the arrangement CSS columns
 * gave it; `moreHighlights` fills the shortest columns underneath it.
 */
function useMosaicColumns() {
  const ref = useRef<HTMLElement>(null)
  const [layout, setLayout] = useState<Highlight[][]>([
    [...highlights, ...moreHighlights],
  ])

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return

    const all = [...highlights, ...moreHighlights]
    const measure = () => {
      const width = el.clientWidth
      const count = columnCount(width, mosaicColumnWidth(), MOSAIC_GAP)
      const column = (width - MOSAIC_GAP * (count - 1)) / count
      const heightOf = (item: Highlight) => column / parseRatio(item.ratio)
      const columns = layoutMosaic(
        highlights.map(heightOf),
        moreHighlights.map(heightOf),
        count,
        MOSAIC_GAP,
      )
      setLayout(columns.map((indices) => indices.map((i) => all[i])))
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, layout }
}

export function ProjectsPage() {
  const [openProject, setOpenProject] = useState<Project | null>(null)
  useDocumentMeta(seo.projects)

  const mosaic = useMosaicColumns()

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

      <section ref={mosaic.ref} className={styles.mosaic}>
        {mosaic.layout.map((column, i) => (
          <div key={i} className={styles.mosaicColumn}>
            {column.map((item) =>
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
