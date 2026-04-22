import { useEffect, useRef, useState } from 'react'
import './App.css'
import Hero from './components/Hero'
import Problem from './components/Problem'
import System from './components/System'
import CandidateGeneration from './components/CandidateGeneration'
import Results from './components/Results'
import HumanEval from './components/HumanEval'
import Implications from './components/Implications'
import ProgressNav from './components/ProgressNav'

const SECTIONS = [
  { id: 'hero', label: 'Overview' },
  { id: 'problem', label: 'The Problem' },
  { id: 'system', label: 'How It Works' },
  { id: 'candidates', label: 'Candidates' },
  { id: 'results', label: 'Results' },
  { id: 'human-eval', label: 'Evaluation' },
  { id: 'implications', label: 'Implications' },
]

function App() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const observers = []
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { threshold: 0.3 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <div className="app">
      <ProgressNav sections={SECTIONS} activeSection={activeSection} />
      <main>
        <Hero />
        <Problem />
        <System />
        <CandidateGeneration />
        <Results />
        <HumanEval />
        <Implications />
      </main>
    </div>
  )
}

export default App
