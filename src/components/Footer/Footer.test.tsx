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

  it('offers the CV as a download', () => {
    render(<Footer />)

    const cv = screen.getByRole('link', { name: 'Download CV' })
    expect(cv).toHaveAttribute('href', '/Daria_Dakhno_CV.pdf')
    expect(cv).toHaveAttribute('download')
  })

  it('renders the phone number as a tel link', () => {
    render(<Footer />)

    expect(
      screen.getByRole('link', { name: profile.phone.label }),
    ).toHaveAttribute('href', profile.phone.href)
  })
})
