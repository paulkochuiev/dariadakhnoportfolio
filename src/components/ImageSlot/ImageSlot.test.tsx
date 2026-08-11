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

  // Without these the browser has no box to reserve until the bytes arrive, and
  // the multi-column card grid reflows every time one lands.
  it('publishes the intrinsic size so the box is reserved before the image loads', () => {
    render(
      <ImageSlot
        image={{ label: 'VESK', src: '/vesk/9.webp', width: 1920, height: 1288 }}
      />,
    )

    const img = screen.getByRole('img', { name: 'VESK' })
    expect(img).toHaveAttribute('width', '1920')
    expect(img).toHaveAttribute('height', '1288')
  })

  it('omits the size attributes when the entry has no dimensions', () => {
    render(<ImageSlot image={{ label: 'Growe logo', src: '/growe-logo.png' }} />)

    const img = screen.getByRole('img', { name: 'Growe logo' })
    expect(img).not.toHaveAttribute('width')
    expect(img).not.toHaveAttribute('height')
  })

  it('falls back to a labelled placeholder when there is no src', () => {
    render(<ImageSlot image={{ label: 'selzy cover' }} />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('selzy cover')).toBeInTheDocument()
  })
})
