import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProjectOverlay } from './ProjectOverlay'
import { projects } from '../../data/projects'

const project = projects.find((p) => p.slug === 'borsch-market')!
const fem = projects.find((p) => p.slug === 'fem')!

describe('ProjectOverlay', () => {
  it('opens with the about copy, ahead of the whole deck', () => {
    render(<ProjectOverlay project={fem} onClose={() => {}} />)

    const slides = screen.getAllByRole('img')
    expect(slides).toHaveLength(fem.slots.length)
    expect(slides[0]).toHaveAttribute('src', fem.slots[0].src)

    const about = screen.getByText(fem.about![0])
    expect(
      about.compareDocumentPosition(slides[0]) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('gives every tag its own hover colour', () => {
    render(<ProjectOverlay project={fem} onClose={() => {}} />)

    for (const tag of fem.tags) {
      expect(screen.getByText(tag.label)).toHaveStyle({
        '--hover-bg': tag.hoverBg,
      })
    }
  })

  it('shows the project title and every tag', () => {
    render(<ProjectOverlay project={project} onClose={() => {}} />)

    expect(screen.getAllByText(project.title).length).toBeGreaterThan(0)
    for (const tag of project.tags) {
      expect(screen.getByText(tag.label)).toBeInTheDocument()
    }
  })

  it('renders every slide in the deck', () => {
    render(<ProjectOverlay project={project} onClose={() => {}} />)

    for (const slot of project.slots) {
      expect(screen.getByAltText(slot.label)).toBeInTheDocument()
    }
  })

  it('closes from the close button', async () => {
    const onClose = vi.fn()
    render(<ProjectOverlay project={project} onClose={onClose} />)

    await userEvent.click(screen.getByRole('button', { name: /close/i }))

    expect(onClose).toHaveBeenCalledOnce()
  })

  it('closes on Escape', async () => {
    const onClose = vi.fn()
    render(<ProjectOverlay project={project} onClose={onClose} />)

    await userEvent.keyboard('{Escape}')

    expect(onClose).toHaveBeenCalledOnce()
  })
})
