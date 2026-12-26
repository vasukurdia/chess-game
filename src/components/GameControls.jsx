import { BOARD_THEMES } from '../utils/themes'
const btn = 'px-3 py-2 rounded bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 dark:hover:bg-stone-600 text-sm disabled:opacity-40'
export default function GameControls({ mode, onUndo, onRestart, onExit, canUndo, rotate, setRotate, boardTheme, setBoardTheme }) {
  return (
    <div className="rounded-lg p-3 bg-white dark:bg-stone-800 shadow space-y-3">
      <div className="flex flex-wrap gap-2">
        <button className={btn} onClick={onUndo} disabled={!canUndo}>↶ Undo</button>
        <button className={btn} onClick={onRestart}>⟳ Restart</button>
        <button className={btn} onClick={onExit}>⌂ Menu</button>
      </div>
      {mode === 'local' && (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={rotate} onChange={(e) => setRotate(e.target.checked)} />
          Rotate board after each turn
        </label>
      )}
      <label className="flex items-center gap-2 text-sm">
        Board
        <select value={boardTheme} onChange={(e) => setBoardTheme(e.target.value)} className="bg-stone-100 dark:bg-stone-700 rounded px-2 py-1">
          {Object.keys(BOARD_THEMES).map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
    </div>
  )
}
