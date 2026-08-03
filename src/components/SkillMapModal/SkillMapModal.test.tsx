import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SkillMapModal } from './SkillMapModal'
import { skillMap } from '../../data/skillMap'

describe('SkillMapModal', () => {
  it('renders every category and its skills', () => {
    render(<SkillMapModal onClose={() => {}} />)

    // Some names are both a category and a skill ("Marketing Design",
    // "Design Systems"), and "After Effects" sits in two categories.
    for (const category of skillMap) {
      expect(screen.getAllByText(category.label).length).toBeGreaterThan(0)
      for (const skill of category.skills) {
        expect(screen.getAllByText(skill).length).toBeGreaterThan(0)
      }
    }
  })

  it('closes from the close button', async () => {
    const onClose = vi.fn()
    render(<SkillMapModal onClose={onClose} />)

    await userEvent.click(screen.getByRole('button', { name: /close/i }))

    expect(onClose).toHaveBeenCalledOnce()
  })

  it('closes when the dim overlay is clicked', async () => {
    const onClose = vi.fn()
    render(<SkillMapModal onClose={onClose} />)

    await userEvent.click(screen.getByTestId('skill-map-overlay'))

    expect(onClose).toHaveBeenCalledOnce()
  })

  it('stays open when the card itself is clicked', async () => {
    const onClose = vi.fn()
    render(<SkillMapModal onClose={onClose} />)

    await userEvent.click(screen.getByRole('dialog'))

    expect(onClose).not.toHaveBeenCalled()
  })

  it('closes on Escape', async () => {
    const onClose = vi.fn()
    render(<SkillMapModal onClose={onClose} />)

    await userEvent.keyboard('{Escape}')

    expect(onClose).toHaveBeenCalledOnce()
  })
})
