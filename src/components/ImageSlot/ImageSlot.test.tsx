import { fireEvent, render, screen } from '@testing-library/react'
import { ImageSlot } from './ImageSlot'
import styles from './ImageSlot.module.css'

const cover = { label: 'VESK', src: '/vesk/9.webp', width: 1920, height: 1288 }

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

  it('shows the skeleton until the image arrives', () => {
    render(<ImageSlot image={cover} />)

    expect(screen.getByRole('img', { name: 'VESK' })).toHaveClass(styles.loading)
  })

  it('drops the skeleton once the image loads', () => {
    render(<ImageSlot image={cover} />)

    const img = screen.getByRole('img', { name: 'VESK' })
    fireEvent.load(img)

    expect(img).not.toHaveClass(styles.loading)
  })

  // A cached image can finish before React attaches onLoad, and that event
  // never replays — without the mount check the skeleton would run forever.
  it('does not strand the skeleton on an already-cached image', () => {
    const complete = vi
      .spyOn(HTMLImageElement.prototype, 'complete', 'get')
      .mockReturnValue(true)

    render(<ImageSlot image={cover} />)

    expect(screen.getByRole('img', { name: 'VESK' })).not.toHaveClass(
      styles.loading,
    )
    complete.mockRestore()
  })

  it('drops the skeleton when the image fails, leaving a plain box', () => {
    render(<ImageSlot image={cover} />)

    const img = screen.getByRole('img', { name: 'VESK' })
    fireEvent.error(img)

    expect(img).not.toHaveClass(styles.loading)
  })

  // Only the AI case offers sound; everything else stays a silent loop.
  it('gives a sound-flagged video its own player with a control', () => {
    render(<ImageSlot image={{ label: 'AI reveal', src: '/ai/2.mp4', sound: true }} />)

    expect(
      screen.getByRole('button', { name: /turn on sound/i }),
    ).toBeInTheDocument()
  })

  it('leaves an unflagged video as a plain silent loop', () => {
    render(<ImageSlot image={{ label: 'we people slide 6', src: '/wepeople/6.mp4' }} />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('falls back to a labelled placeholder when there is no src', () => {
    render(<ImageSlot image={{ label: 'selzy cover' }} />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('selzy cover')).toBeInTheDocument()
  })
})
