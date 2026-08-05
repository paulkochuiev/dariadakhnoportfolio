import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('App', () => {
  it('renders the me page at /', () => {
    renderAt('/')

    expect(screen.getByRole('heading', { level: 2, name: 'skills' })).toBeInTheDocument()
  })

  it('renders the projects page at /projects', () => {
    renderAt('/projects')

    expect(screen.getByRole('button', { name: 'Borsch Market. Local farm shop.' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2, name: 'skills' })).not.toBeInTheDocument()
  })

  it('renders the footer on both routes', () => {
    renderAt('/projects')

    expect(screen.getByRole('heading', { level: 2, name: /let’s talk/ })).toBeInTheDocument()
  })

  it('navigates from the me page to projects via the header', async () => {
    renderAt('/')

    await userEvent.click(screen.getByRole('link', { name: 'projects' }))

    expect(screen.getByRole('button', { name: 'Borsch Market. Local farm shop.' })).toBeInTheDocument()
  })
})
