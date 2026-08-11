import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProjectsPage } from './ProjectsPage'
import { highlights, projects } from '../data/projects'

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

    for (const item of highlights) {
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

    const item = highlights.find((h) => h.slug === 'we-people')!
    await userEvent.click(screen.getByLabelText(item.label))

    expect(
      screen.getByRole('dialog', { name: 'We People. Internal podcast.' }),
    ).toBeInTheDocument()
  })

  // The featured grid is CSS multi-column and the covers keep their own
  // proportions, so a cover that arrives without a reserved box reshuffles
  // every card around it.
  it('gives every cover an intrinsic size to reserve its box', () => {
    for (const project of projects) {
      for (const cover of [project.cover, project.coverHover]) {
        expect(cover.width, `${cover.label} width`).toBeGreaterThan(0)
        expect(cover.height, `${cover.label} height`).toBeGreaterThan(0)
      }
    }
  })

  it('points every highlight at a project that exists', () => {
    for (const item of highlights) {
      expect(projects.some((p) => p.slug === item.slug)).toBe(true)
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
