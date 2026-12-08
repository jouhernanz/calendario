import { motion } from 'framer-motion'

const VIEWS = [
  { id: 'month', label: 'Mes' },
  { id: 'week', label: 'Semana' },
  { id: 'day', label: 'Día' },
]

function Navigation({ view, setView }) {
  return (
    <div role="tablist" aria-label="Vista" className="grid grid-cols-3 rounded-full bg-slate-200/70 p-1">
      {VIEWS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={view === id}
          onClick={() => setView(id)}
          className={`relative rounded-full py-2 text-sm font-semibold transition-colors ${
            view === id ? 'text-slate-900' : 'text-slate-500'
          }`}
        >
          {view === id && (
            <motion.span
              layoutId="view-pill"
              className="absolute inset-0 rounded-full bg-white shadow-sm"
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          <span className="relative">{label}</span>
        </button>
      ))}
    </div>
  )
}

export default Navigation
