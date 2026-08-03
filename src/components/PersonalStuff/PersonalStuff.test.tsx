import { render, screen } from '@testing-library/react'
import { PersonalStuff } from './PersonalStuff'
import { profile } from '../../data/profile'

describe('PersonalStuff', () => {
  it('renders every personal chip from the data', () => {
    render(<PersonalStuff />)

    for (const chip of profile.personal) {
      // Wrapper and chip share the text, so match the innermost element.
      expect(screen.getAllByText(chip.label).length).toBeGreaterThan(0)
    }
  })

  it('keeps the hand-tuned scatter offsets on the floating wrapper', () => {
    const { container } = render(<PersonalStuff />)

    const first = profile.personal[0]
    const wrapper = container.querySelector<HTMLElement>('[style*="margin-top"]')

    expect(wrapper).not.toBeNull()
    expect(wrapper!.style.marginTop).toBe(`${first.marginTop}px`)
    // Negative animation delay desyncs the chips from each other.
    expect(wrapper!.style.animationDelay).toBe('0s')
  })
})
