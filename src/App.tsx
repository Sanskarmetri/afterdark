import { lazy, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import AgeGate from './components/AgeGate'
import Layout from './components/Layout'
import ProfileDialog from './components/ProfileDialog'
import Home from './pages/Home'
import Games from './pages/Games'
import Multiplayer from './pages/Multiplayer'
import HowToPlay from './pages/HowToPlay'
import ResponsiblePlay from './pages/ResponsiblePlay'
import TruthDare from './pages/games/TruthDare'
import NeverHaveIEver from './pages/games/NeverHaveIEver'
import WouldYouRather from './pages/games/WouldYouRather'
import MostLikelyTo from './pages/games/MostLikelyTo'
import SpinBottle from './pages/games/SpinBottle'
import CoupleChallenges from './pages/games/CoupleChallenges'
import ChallengeGenerator from './pages/games/ChallengeGenerator'
import AdultQuiz from './pages/games/AdultQuiz'

const AfterHours = lazy(() => import('./pages/AfterHours'))
const Characters = lazy(() => import('./pages/Characters'))
const CharacterDetail = lazy(() => import('./pages/CharacterDetail'))
const Library = lazy(() => import('./pages/Library'))
const DatingSimulator = lazy(() => import('./pages/games/DatingSimulator'))
const SecretDesires = lazy(() => import('./pages/games/SecretDesires'))
const FantasyRomance = lazy(() => import('./pages/games/FantasyRomance'))
const VirtualCompanion = lazy(() => import('./pages/games/VirtualCompanion'))
const MidnightStories = lazy(() => import('./pages/games/MidnightStories'))

const AGE_KEY = 'ad-age-18plus'

export default function App() {
  const [verified, setVerified] = useState(() => {
    try { return window.localStorage.getItem(AGE_KEY) === 'true' } catch { return false }
  })

  const confirm = () => {
    try { window.localStorage.setItem(AGE_KEY, 'true') } catch { /* memory only */ }
    setVerified(true)
  }
  const exit = () => {
    try { window.localStorage.removeItem(AGE_KEY) } catch { /* memory only */ }
    setVerified(false)
    window.scrollTo(0, 0)
  }

  if (!verified) return <AgeGate onConfirm={confirm} />

  return (
    <>
      <Routes>
        <Route element={<Layout onExit={exit} />}>
          <Route path="/" element={<Home />} />
          <Route path="/after-hours" element={<AfterHours />} />
          <Route path="/after-hours/dating-simulator" element={<DatingSimulator />} />
          <Route path="/after-hours/secret-desires" element={<SecretDesires />} />
          <Route path="/after-hours/fantasy-romance" element={<FantasyRomance />} />
          <Route path="/after-hours/virtual-companion" element={<VirtualCompanion />} />
          <Route path="/after-hours/midnight-stories" element={<MidnightStories />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/characters/:id" element={<CharacterDetail />} />
          <Route path="/library" element={<Library />} />
          <Route path="/games" element={<Games />} />
          <Route path="/multiplayer" element={<Multiplayer />} />
          <Route path="/how-to-play" element={<HowToPlay />} />
          <Route path="/responsible-play" element={<ResponsiblePlay />} />
          <Route path="/games/truth-or-dare" element={<TruthDare />} />
          <Route path="/games/never-have-i-ever" element={<NeverHaveIEver />} />
          <Route path="/games/would-you-rather" element={<WouldYouRather />} />
          <Route path="/games/most-likely-to" element={<MostLikelyTo />} />
          <Route path="/games/spin-the-bottle" element={<SpinBottle />} />
          <Route path="/games/couple-challenges" element={<CoupleChallenges />} />
          <Route path="/games/challenge-generator" element={<ChallengeGenerator />} />
          <Route path="/games/adult-quiz" element={<AdultQuiz />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
      <ProfileDialog />
    </>
  )
}
