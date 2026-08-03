import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProjectsPage } from './ProjectsPage'
import { mosaic, projects } from '../data/projects'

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

  it('renders every mosaic slot', () => {
    render(<ProjectsPage />)

    for (const item of mosaic) {
      expect(screen.getByText(item.label)).toBeInTheDocument()
    }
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
