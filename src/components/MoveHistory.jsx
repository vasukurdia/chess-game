import { useEffect, useRef } from 'react'

export default function MoveHistory({ history }) {
  const box = useRef(null)

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight
  }, [history.length])

  const rows = []
  for (let i = 0; i < history.length; i += 2) rows.push([history[i], history[i + 1]])

  return (
    <div ref={box} className="rounded-lg p-3 bg-white dark:bg-stone-800 shadow h-48 overflow-y-auto text-sm font-mono">
      {rows.length === 0 && <span className="text-stone-400">No moves yet</span>}
      {rows.map((r, i) => (
        <div key={i} className="flex gap-3">
          <span className="w-6 text-stone-400">{i + 1}.</span>
          <span className="w-16">{r[0]}</span>
          <span className="w-16">{r[1]}</span>
        </div>
      ))}
    </div>
  )
}