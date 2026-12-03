import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProjectsPage } from './ProjectsPage'
import { highlights, moreHighlights, projects } from '../data/projects'

// Both mosaic batches render on the page, so every check covers both.
const allHighlights = [...highlights, ...moreHighlights]

describe('ProjectsPage', () => {
  it('renders every featured project with its tags', () => {
    render(<ProjectsPage />)

    for (const project of projects) {
      expect(
        screen.getByRole('button', { name: project.title }),
      ).toBeInTheDocument()
      for (const tag of project.tags) {
        expect(screen.getAllByText(tag.label).length).toBeGreaterThan(0)
      }
    }
  })

  it('renders every highlight', () => {
    render(<ProjectsPage />)

    for (const item of allHighlights) {
      // Stills carry the label as alt text, the animated one as an aria-label.
      expect(
        screen.queryByAltText(item.label) ??
          screen.queryByLabelText(item.label),
      ).toBeInTheDocument()
    }
  })

  it('keeps the animated highlight playing', () => {
    const { container } = render(<ProjectsPage />)

    const video = container.querySelector('section video')
    expect(video).toHaveAttribute('src', '/wepeople/2.mp4')
    expect((video as HTMLVideoElement).autoplay).toBe(true)
    expect((video as HTMLVideoElement).loop).toBe(true)
  })

  it('opens the project a highlight belongs to', async () => {
    render(<ProjectsPage />)

    const item = allHighlights.find((h) => h.slug === 'we-people')!
    await userEvent.click(screen.getByLabelText(item.label))

    expect(
      screen.getByRole('dialog', { name: 'We People. Internal podcast.' }),
    ).toBeInTheDocument()
  })

  // The featured grid is CSS multi-column, so the cover frame is what reserves
  // the card's height before any image loads — and what staggers the columns.
  it('gives every card a cover ratio to reserve its box', () => {
    for (const project of projects) {
      expect(project.coverRatio, `${project.slug} coverRatio`).toMatch(
        /^\d+ \/ \d+$/,
      )
    }
  })

  // Identical ratios would collapse the masonry back into a table of rows.
  // The spread is currently narrow on purpose: every cover is a landscape
  // composition with a wordmark in it, and these are their uncropped shapes.
  it('keeps the card ratios distinct so the columns stagger', () => {
    const heights = projects.map((p) => {
      const [w, h] = p.coverRatio.split(' / ').map(Number)
      return (h / w).toFixed(3)
    })

    expect(new Set(heights).size).toBeGreaterThan(1)
  })

  it('points every case-backed highlight at a project that exists', () => {
    for (const item of allHighlights.filter((h) => h.slug)) {
      expect(projects.some((p) => p.slug === item.slug)).toBe(true)
    }
  })

  // Marketing pieces have no case behind them. A button that opens nothing is a
  // lie to keyboard and screen-reader users, so those tiles are not buttons.
  it('leaves highlights with no case out of the click targets', () => {
    render(<ProjectsPage />)

    for (const item of allHighlights.filter((h) => !h.slug)) {
      const tile = item.src?.endsWith('.mp4')
        ? screen.getByLabelText(item.label)
        : screen.getByAltText(item.label)
      expect(tile.closest('button')).toBeNull()
    }
  })

  it('captions those tiles so the work is still named', () => {
    render(<ProjectsPage />)

    for (const item of allHighlights.filter((h) => !h.slug)) {
      expect(item.note, `${item.label} needs a note`).toBeTruthy()
      expect(screen.getByText(item.note!)).toBeInTheDocument()
    }
  })

  it('opens nothing when a caption-only tile is clicked', async () => {
    render(<ProjectsPage />)

    const item = allHighlights.find((h) => !h.slug)!
    await userEvent.click(screen.getByAltText(item.label))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('still gives every case-backed tile a working click', () => {
    for (const item of allHighlights.filter((h) => h.slug)) {
      expect(item.note, `${item.label} should not carry a note`).toBeUndefined()
    }
  })

  it('stacks a hover image behind every cover', () => {
    render(<ProjectsPage />)

    for (const project of projects) {
      // Real covers carry the label as alt text, placeholders as their caption.
      const { label } = project.coverHover
      expect(
        screen.queryByAltText(label) ?? screen.queryByText(label),
      ).toBeInTheDocument()
    }
  })

  it('opens the detail overlay from a tag, so the whole card is one target', async () => {
    render(<ProjectsPage />)

    await userEvent.click(screen.getAllByText(projects[0].tags[0].label)[0])

    expect(
      screen.getByRole('dialog', { name: projects[0].title }),
    ).toBeInTheDocument()
  })

  it('opens the detail overlay from the cover image', async () => {
    render(<ProjectsPage />)

    await userEvent.click(screen.getByAltText(projects[0].cover.label))

    expect(
      screen.getByRole('dialog', { name: projects[0].title }),
    ).toBeInTheDocument()
  })

  it('opens the detail overlay for the clicked project', async () => {
    render(<ProjectsPage />)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await userEvent.click(
      screen.getByRole('button', { name: projects[1].title }),
    )

    expect(
      screen.getByRole('dialog', { name: projects[1].title }),
    ).toBeInTheDocument()
  })

  it('closes the detail overlay again', async () => {
    render(<ProjectsPage />)

    await userEvent.click(
      screen.getByRole('button', { name: projects[0].title }),
    )
    await userEvent.click(screen.getByRole('button', { name: /close/i }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
