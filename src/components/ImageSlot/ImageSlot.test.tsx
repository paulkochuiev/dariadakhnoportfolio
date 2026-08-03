import { render, screen } from '@testing-library/react'
import { ImageSlot } from './ImageSlot'

describe('ImageSlot', () => {
  it('renders a real image when a src is provided', () => {
    render(<ImageSlot image={{ label: 'Growe logo', src: '/growe-logo.png' }} />)

    const img = screen.getByRole('img', { name: 'Growe logo' })
    expect(img).toHaveAttribute('src', '/growe-logo.png')
  })

  it('falls back to a labelled placeholder when there is no src', () => {
    render(<ImageSlot image={{ label: 'selzy cover' }} />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('selzy cover')).toBeInTheDocument()
  })
})
