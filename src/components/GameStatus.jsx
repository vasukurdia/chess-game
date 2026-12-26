export default function GameStatus({ chess, mode, color, thinking, status }) {
  const turn = chess.turn() === 'w' ? 'White' : 'Black'
  let label = `${turn} to move`
  if (mode === 'computer') label = thinking ? 'Computer is thinking…' : chess.turn() === color[0] ? 'Your move' : 'Computer to move'
  if (status.over) label = status.text
  return (
    <div className="rounded-lg p-3 bg-white dark:bg-stone-800 shadow">
      <div className="flex items-center gap-2 font-semibold">
        <span className={`inline-block w-4 h-4 rounded-full border border-stone-500 ${chess.turn() === 'w' ? 'bg-white' : 'bg-black'}`} />
        {label}
      </div>
      {chess.inCheck() && !status.over && <div className="text-red-500 text-sm mt-1">Check!</div>}
    </div>
  )
}
