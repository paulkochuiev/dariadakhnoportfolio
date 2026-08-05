import { render } from '@testing-library/react'
import { Hero } from './Hero'
import { profile } from '../../data/profile'

describe('Hero', () => {
  it('plays the second tile as a silent looping video', () => {
    const { container } = render(<Hero />)

    const tile = profile.heroTiles[1]
    const video = container.querySelector('video')
    expect(video).toHaveAttribute('src', tile.src)
    expect(video).toHaveAttribute('aria-label', tile.label)
    expect(video?.autoplay).toBe(true)
    expect(video?.loop).toBe(true)
    expect(video?.muted).toBe(true)
  })

  it('fills every tile with its own media, in order', () => {
    const { container } = render(<Hero />)

    // Everything but the portrait, which sits outside the tile cluster.
    const tileMedia = [...container.querySelectorAll('img, video')]
      .map((el) => el.getAttribute('src'))
      .filter((src) => src !== profile.portrait.src)

    expect(tileMedia).toEqual(profile.heroTiles.map((tile) => tile.src))
  })
})
