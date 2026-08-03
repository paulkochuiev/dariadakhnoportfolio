import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'
import { profile } from '../../data/profile'

describe('Footer', () => {
  it('renders a link for every contact with its href', () => {
    render(<Footer />)

    for (const contact of profile.contacts) {
      expect(screen.getByRole('link', { name: contact.label })).toHaveAttribute(
        'href',
        contact.href,
      )
    }
  })

  it('downloads the CV under its full filename', () => {
    render(<Footer />)

    const cv = screen.getByRole('link', { name: 'Download CV' })
    // The saved filename comes from the URL, so the path is the contract.
    expect(cv).toHaveAttribute(
      'href',
      '/Daria_Dakhno_Senior_Graphic_Marketing_Designer.pdf',
    )
    expect(cv).toHaveAttribute('download')
  })

  it('renders the phone number as a tel link', () => {
    render(<Footer />)

    expect(
      screen.getByRole('link', { name: profile.phone.label }),
    ).toHaveAttribute('href', profile.phone.href)
  })
})
