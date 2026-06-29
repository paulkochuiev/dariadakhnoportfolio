import { render, screen } from '@testing-library/react'
import { GetInTouch } from './GetInTouch'
import { profile } from '../../data/profile'

describe('GetInTouch', () => {
  it('renders a link for every contact with its href', () => {
    render(<GetInTouch />)
    for (const contact of profile.contacts) {
      const link = screen.getByRole('link', { name: contact.label })
      expect(link).toHaveAttribute('href', contact.href)
    }
  })
})
