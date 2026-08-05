import { render, screen } from '@testing-library/react'
import { ImageSlot } from './ImageSlot'

describe('ImageSlot', () => {
  it('renders a real image when a src is provided', () => {
    render(<ImageSlot image={{ label: 'Growe logo', src: '/growe-logo.png' }} />)

    const img = screen.getByRole('img', { name: 'Growe logo' })
    expect(img).toHaveAttribute('src', '/growe-logo.png')
  })

  it('plays an .mp4 src as a silent looping video', () => {
    const { container } = render(
      <ImageSlot image={{ label: 'we people slide 6', src: '/wepeople/6.mp4' }} />,
    )

    const video = container.querySelector('video')
    expect(video).toHaveAttribute('src', '/wepeople/6.mp4')
    expect(video).toHaveAttribute('aria-label', 'we people slide 6')
    expect(video?.autoplay).toBe(true)
    expect(video?.loop).toBe(true)
    expect(video?.muted).toBe(true)
  })

  it('falls back to a labelled placeholder when there is no src', () => {
    render(<ImageSlot image={{ label: 'selzy cover' }} />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('selzy cover')).toBeInTheDocument()
  })
})
