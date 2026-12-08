import { motion } from 'framer-motion'

const VIEWS = [
  { id: 'month', label: 'Mes' },
  { id: 'week', label: 'Semana' },
  { id: 'day', label: 'Día' },
]

function Navigation({ view, setView }) {
  return (
    <div role="tablist" aria-label="Vista" className="grid grid-cols-3 border-b border-ola-noche/15">
      {VIEWS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={view === id}
          onClick={() => setView(id)}
          className={`relative py-2 text-sm transition-colors ${
            view === id ? 'font-medium text-ola-noche' : 'font-light text-ola-noche/50'
          }`}
        >
          {view === id && (
            <motion.span
              layoutId="view-pill"
              className="absolute inset-x-8 -bottom-px h-0.5 rounded-full bg-ola-noche"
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
