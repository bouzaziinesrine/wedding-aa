import Hero from './components/Hero'
import Invitation from './components/Invitation'
import Countdown from './components/Countdown'
import Venue from './components/Venue'
import Closing from './components/Closing'
import MusicPlayer from './components/MusicPlayer'
import FloatingPetals from './components/FloatingPetals'
import useReveal from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <>
      <FloatingPetals />
      <MusicPlayer />
      <Hero />
      <div className="content-after-hero">
        <Invitation />
        <Countdown />
        <Venue />
        <Closing />
      </div>
    </>
  )
}
