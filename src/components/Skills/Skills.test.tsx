import { render, screen } from '@testing-library/react'
import { Skills } from './Skills'
import { profile } from '../../data/profile'

describe('Skills', () => {
  it('renders every "what I do" item from the data', () => {
    render(<Skills />)
    for (const item of profile.whatIDo) {
      expect(screen.getByText(item)).toBeInTheDocument()
    }
  })

  it('renders every "how I work" item from the data', () => {
    render(<Skills />)
    for (const item of profile.howIWork) {
      expect(screen.getByText(item)).toBeInTheDocument()
    }
  })
})
