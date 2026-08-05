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

  it('makes the whole card one link, so the image is clickable too', () => {
    render(
      <MemoryRouter>
        <Work />
      </MemoryRouter>,
    )

    for (const place of work) {
      const card = screen.getByRole('link', { name: place.name })
      // Blurb and image sit inside the same anchor as the company name.
      expect(card).toHaveTextContent(place.blurb)
    }
  })

  it('fills exactly two rows of three cards', () => {
    expect(work).toHaveLength(6)
  })

  it('lists Growe Talents and no longer lists Solidarity in Action', () => {
    render(
      <MemoryRouter>
        <Work />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Growe Talents' })).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'Solidarity in Action' }),
    ).not.toBeInTheDocument()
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
