import { useState } from 'react'
import { motion } from 'framer-motion'

function EventForm({ onClose, onSubmit, selectedDate }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Trabajo')
  const [color, setColor] = useState('bg-blue-500')

  const colors = [
    { name: 'Azul', value: 'bg-blue-500' },
    { name: 'Verde', value: 'bg-green-500' },
    { name: 'Rojo', value: 'bg-red-500' },
    { name: 'Púrpura', value: 'bg-purple-500' },
    { name: 'Amarillo', value: 'bg-yellow-500' },
    { name: 'Rosa', value: 'bg-pink-500' },
  ]

  const categories = ['Trabajo', 'Reunión', 'Personal', 'Cumpleaños', 'Vacaciones', 'Otro']

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      onSubmit({
        title,
        date: selectedDate,
        category,
        color,
      })
      setTitle('')
      setCategory('Trabajo')
      setColor('bg-blue-500')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.form
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="bg-white rounded-lg p-6 shadow-2xl max-w-md w-full space-y-4"
      >
        <h2 className="text-2xl font-bold text-gray-800">Crear Evento</h2>

        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Título del Evento
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ingresa el título del evento"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Categoría
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Color Selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Color
          </label>
          <div className="grid grid-cols-6 gap-2">
            {colors.map(c => (
              <motion.button
                key={c.value}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() => setColor(c.value)}
                className={`w-8 h-8 rounded-full ${c.value} transition-all ${
                  color === c.value ? 'ring-2 ring-offset-2 ring-gray-400' : ''
                }`}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Date Info */}
        <div className="p-3 bg-blue-100 rounded-lg">
          <p className="text-sm text-blue-800">
            📅 {selectedDate.toLocaleDateString('es-ES', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
          >
            Cancelar
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
          >
            Crear
          </motion.button>
        </div>
      </motion.form>
    </motion.div>
  )
}

export default EventForm
