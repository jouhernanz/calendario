import { motion } from 'framer-motion'

function Navigation({ view, setView }) {
  const views = [
    { id: 'month', label: '📅 Mes', icon: '📅' },
    { id: 'week', label: '📊 Semana', icon: '📊' },
    { id: 'day', label: '📆 Día', icon: '📆' }
  ]

  return (
    <div className="flex gap-2 mb-6 border-b border-slate-200 pb-4">
      {views.map(({ id, label }) => (
        <motion.button
          key={id}
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
          onClick={() => setView(id)}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
            view === id
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          {label}
        </motion.button>
      ))}
    </div>
  )
}

export default Navigation
