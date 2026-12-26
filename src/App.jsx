import { useState, useEffect } from 'react'
import Home from './pages/Home'
import Game from './pages/Game'

export default function App() {
  const [config, setConfig] = useState(null)
  const [dark, setDark] = useState(() => localStorage.getItem('chess-dark') !== '0')
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('chess-dark', dark ? '1' : '0')
  }, [dark])

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between px-4 py-3 border-b border-stone-300 dark:border-stone-700">
        <h1 className="text-xl font-bold">♞ Chess</h1>
        <button onClick={() => setDark(!dark)} className="px-3 py-1 rounded bg-stone-200 dark:bg-stone-700 text-sm">
          {dark ? '☀ Light' : '🌙 Dark'}
        </button>
      </header>
      {config ? <Game config={config} onExit={() => setConfig(null)} /> : <Home onStart={setConfig} />}
    </div>
  )
}
