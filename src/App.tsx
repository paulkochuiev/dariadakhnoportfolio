import { Header } from './components/Header/Header'
import { Intro } from './components/Intro/Intro'
import { Skills } from './components/Skills/Skills'
import { PersonalStuff } from './components/PersonalStuff/PersonalStuff'
import { GetInTouch } from './components/GetInTouch/GetInTouch'

function App() {
  return (
    <>
      <Header />
      <main>
        <Intro />
        <Skills />
        <PersonalStuff />
        <GetInTouch />
      </main>
    </>
  )
}

export default App
