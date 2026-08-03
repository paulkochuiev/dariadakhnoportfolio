import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProjectOverlay } from './ProjectOverlay'
import { projects } from '../../data/projects'

const project = projects[0]

describe('ProjectOverlay', () => {
  it('shows the project title and every tag', () => {
    render(<ProjectOverlay project={project} onClose={() => {}} />)

    expect(screen.getAllByText(project.title).length).toBeGreaterThan(0)
    for (const tag of project.tags) {
      expect(screen.getByText(tag.label)).toBeInTheDocument()
    }
  })

  it('renders the cover and every detail slot', () => {
    render(<ProjectOverlay project={project} onClose={() => {}} />)

    expect(screen.getByText(project.cover.label)).toBeInTheDocument()
    for (const slot of project.slots) {
      expect(screen.getByText(slot.label)).toBeInTheDocument()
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
