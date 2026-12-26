import { useState } from 'react'
import ChessBoard from '../components/ChessBoard'
import GameControls from '../components/GameControls'
import GameStatus from '../components/GameStatus'
import MoveHistory from '../components/MoveHistory'
import useChessGame from '../hooks/useChessGame'
import { BOARD_THEMES } from '../utils/themes'

export default function Game({ config, onExit }) {
  const g = useChessGame(config)
  const [rotate, setRotate] = useState(false)
  const [boardTheme, setBoardTheme] = useState('Classic')

  const orientation = config.mode === 'computer' ? config.color
    : rotate && g.chess.turn() === 'b' ? 'black' : 'white'

  return (
    <main className="max-w-5xl mx-auto p-4 grid gap-4 lg:grid-cols-[minmax(0,600px)_1fr] relative">
      <div className="w-full max-w-[600px] mx-auto lg:mx-0">
        <ChessBoard chess={g.chess} fen={g.fen} orientation={orientation} canMove={g.canMove}
          onMove={g.makeMove} theme={BOARD_THEMES[boardTheme]} lastMove={g.lastMove} />
      </div>
      <aside className="space-y-3">
        <GameStatus chess={g.chess} mode={config.mode} color={config.color} thinking={g.thinking} status={g.status} />
        <GameControls mode={config.mode} onUndo={g.undo} onRestart={g.reset} onExit={onExit}
          canUndo={g.history.length > 0} rotate={rotate} setRotate={setRotate}
          boardTheme={boardTheme} setBoardTheme={setBoardTheme} />
        <MoveHistory history={g.history} />
      </aside>

      {g.status.over && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-stone-800 rounded-xl p-6 text-center space-y-4 shadow-xl">
            <h2 className="text-2xl font-bold">Game Over</h2>
            <p>{g.status.text}</p>
            <div className="flex gap-2 justify-center">
              <button className="px-4 py-2 rounded bg-emerald-600 text-white" onClick={g.reset}>Play again</button>
              <button className="px-4 py-2 rounded bg-stone-200 dark:bg-stone-700" onClick={g.undo}>Undo</button>
              <button className="px-4 py-2 rounded bg-stone-200 dark:bg-stone-700" onClick={onExit}>Menu</button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
