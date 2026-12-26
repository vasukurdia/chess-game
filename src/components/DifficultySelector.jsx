export default function DifficultySelector({ value, onChange }) {
  return (
    <div className="flex gap-2">
      {['easy', 'medium', 'hard'].map((d) => (
        <button key={d} onClick={() => onChange(d)}
          className={`flex-1 py-2 rounded capitalize ${value === d ? 'bg-emerald-600 text-white' : 'bg-stone-200 dark:bg-stone-700'}`}>
          {d}
        </button>
      ))}
    </div>
  )
}
