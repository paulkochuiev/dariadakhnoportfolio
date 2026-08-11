import { fireEvent, render, screen } from '@testing-library/react'
import { SoundVideo } from './SoundVideo'

const setup = () => render(<SoundVideo src="/ai/2.mp4" label="AI agents reveal" />)
const video = () => screen.getByLabelText('AI agents reveal') as HTMLVideoElement
const control = (name: RegExp) => screen.getByRole('button', { name })

describe('SoundVideo', () => {
  // Autoplay with audio is blocked outright, so muted is the only way in.
  it('starts muted so autoplay is allowed at all', () => {
    setup()

    expect(video().muted).toBe(true)
    expect(video()).toHaveAttribute('autoplay')
    expect(video()).toHaveAttribute('loop')
  })

  it('spells out the offer while the video is silent', () => {
    setup()

    expect(screen.getByText(/turn on sound/i)).toBeInTheDocument()
  })

  it('drops the wording once sound is on, keeping the control', () => {
    setup()

    fireEvent.click(control(/turn on sound/i))

    expect(video().muted).toBe(false)
    expect(screen.queryByText(/turn on sound/i)).not.toBeInTheDocument()
    expect(control(/turn off sound/i)).toBeInTheDocument()
  })

  it('offers again after the viewer mutes it back', () => {
    setup()

    fireEvent.click(control(/turn on sound/i))
    fireEvent.click(control(/turn off sound/i))

    expect(video().muted).toBe(true)
    expect(screen.getByText(/turn on sound/i)).toBeInTheDocument()
  })

  // Otherwise scrolling from one film to the next stacks two soundtracks.
  it('silences every other video when this one starts speaking', () => {
    const other = document.createElement('video')
    other.muted = false
    document.body.appendChild(other)
    setup()

    fireEvent.click(control(/turn on sound/i))

    expect(other.muted).toBe(true)
    expect(video().muted).toBe(false)
    other.remove()
  })
})
