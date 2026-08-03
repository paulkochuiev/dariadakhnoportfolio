import { useState } from 'react'
import { Hero } from '../components/Hero/Hero'
import { PersonalStuff } from '../components/PersonalStuff/PersonalStuff'
import { SkillMapModal } from '../components/SkillMapModal/SkillMapModal'
import { Skills } from '../components/Skills/Skills'
import { Work } from '../components/Work/Work'

export function MePage() {
  const [skillMapOpen, setSkillMapOpen] = useState(false)

  return (
    <main>
      <Hero />
      <Skills onOpenSkillMap={() => setSkillMapOpen(true)} />
      <Work />
      <PersonalStuff />

      {skillMapOpen && <SkillMapModal onClose={() => setSkillMapOpen(false)} />}
    </main>
  )
}
