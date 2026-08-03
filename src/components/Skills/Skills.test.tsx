import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Skills } from './Skills'
import { profile } from '../../data/profile'

describe('Skills', () => {
  it('renders every "what I actually do" item from the data', () => {
    render(<Skills onOpenSkillMap={() => {}} />)

    for (const item of profile.whatIDo.flat()) {
      expect(screen.getByText(item)).toBeInTheDocument()
    }
  })

  it('renders every "how I work" item from the data', () => {
    render(<Skills onOpenSkillMap={() => {}} />)

    for (const item of profile.howIWork) {
      expect(screen.getByText(item)).toBeInTheDocument()
    }
  })

  it('opens the skill map from the heading action', async () => {
    const onOpenSkillMap = vi.fn()
    render(<Skills onOpenSkillMap={onOpenSkillMap} />)

    await userEvent.click(screen.getByRole('button', { name: /skill map/ }))

    expect(onOpenSkillMap).toHaveBeenCalledOnce()
  })
})
