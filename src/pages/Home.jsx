import { useState } from 'react'
import DifficultySelector from '../components/DifficultySelector'

export default function Home({ onStart }) {
  const [difficulty, setDifficulty] = useState('medium')
  const [color, setColor] = useState('white')
  let saved = null
  try { saved = JSON.parse(localStorage.getItem('chess-save')) } catch { /* none */ }

  const card = 'rounded-xl p-5 bg-white dark:bg-stone-800 shadow space-y-4'
  const primary = 'w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold'
  return (
    <main className="max-w-3xl mx-auto p-4 grid gap-4 md:grid-cols-2">
      <section className={card}>
        <h2 className="text-lg font-bold">Play vs Computer</h2>
        <div><p className="text-sm mb-1">Difficulty</p><DifficultySelector value={difficulty} onChange={setDifficulty} /></div>
        <div>
          <p className="text-sm mb-1">Play as</p>
          <div className="flex gap-2">
            {['white', 'black', 'random'].map((c) => (
              <button key={c} onClick={() => setColor(c)}
                className={`flex-1 py-2 rounded capitalize ${color === c ? 'bg-emerald-600 text-white' : 'bg-stone-200 dark:bg-stone-700'}`}>{c}</button>
            ))}
          </div>
        </div>
        <button className={primary}
          onClick={() => onStart({ mode: 'computer', difficulty, color: color === 'random' ? (Math.random() < 0.5 ? 'white' : 'black') : color })}>
          Start Game
        </button>
      </section>
      <section className={card}>
        <h2 className="text-lg font-bold">Local Multiplayer</h2>
        <p className="text-sm text-stone-500 dark:text-stone-400">Pass and play on one screen. Player 1 is White, Player 2 is Black.</p>
        <button className={primary} onClick={() => onStart({ mode: 'local' })}>Start Game</button>
      </section>
      {saved && (
        <button className="md:col-span-2 py-3 rounded-lg bg-stone-200 dark:bg-stone-700"
          onClick={() => onStart({ ...saved.config, resume: saved.pgn })}>
          ↻ Resume saved game ({saved.config.mode === 'computer' ? 'vs Computer' : 'Local'})
        </button>
      )}
    </main>
  )
}
