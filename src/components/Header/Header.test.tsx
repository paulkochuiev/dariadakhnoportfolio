import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Header } from './Header'

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Header />
    </MemoryRouter>,
  )
}

describe('Header', () => {
  it('marks "me" as the current page on the home route', () => {
    renderAt('/')

    expect(screen.getByRole('link', { name: 'me' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: 'projects' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('marks "projects" as the current page on the projects route', () => {
    renderAt('/projects')

    expect(screen.getByRole('link', { name: 'projects' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: 'me' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('points the wordmark back at the me page', () => {
    renderAt('/projects')

    expect(screen.getByRole('link', { name: 'daria dakhno' })).toHaveAttribute(
      'href',
      '/',
    )
  })
})
