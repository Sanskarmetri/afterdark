import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import AgeGate from './components/AgeGate'
import Layout from './components/Layout'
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
    <Routes>
      <Route element={<Layout onExit={exit} />}>
        <Route path="/" element={<Home />} />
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
  )
}
