import { render, screen } from '@testing-library/react'
import { Section } from './Section'

describe('Section', () => {
  it('renders the title as a level-2 heading above its body', () => {
    render(<Section title="personal stuff">body</Section>)

    expect(
      screen.getByRole('heading', { level: 2, name: 'personal stuff' }),
    ).toBeInTheDocument()
    expect(screen.getByText('body')).toBeInTheDocument()
  })

  it('renders an action next to the heading when one is given', () => {
    render(
      <Section title="skills" action={<button>skill map</button>}>
        body
      </Section>,
    )

    expect(screen.getByRole('button', { name: 'skill map' })).toBeInTheDocument()
  })
})
