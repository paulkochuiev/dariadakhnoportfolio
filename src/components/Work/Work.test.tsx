import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Work } from './Work'
import { work } from '../../data/work'

describe('Work', () => {
  it('links every company to its real site in a new tab', () => {
    render(
      <MemoryRouter>
        <Work />
      </MemoryRouter>,
    )

    for (const place of work) {
      const link = screen.getByRole('link', { name: place.name })
      expect(link).toHaveAttribute('href', place.href)
      expect(link).toHaveAttribute('target', '_blank')
    }
  })

  it('sends the heading action through to the projects page', () => {
    render(
      <MemoryRouter>
        <Work />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: /case studies/ })).toHaveAttribute(
      'href',
      '/projects',
    )
  })
})
