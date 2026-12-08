import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const COLORS = [
  { name: 'Azul océano', value: 'bg-ola-azul' },
  { name: 'Índigo', value: 'bg-ola-indigo' },
  { name: 'Lavanda', value: 'bg-ola-lavanda' },
  { name: 'Rosa', value: 'bg-ola-rosa' },
  { name: 'Coral', value: 'bg-ola-coral' },
  { name: 'Fresa', value: 'bg-ola-fresa' },
]

const CATEGORIES = ['Trabajo', 'Reunión', 'Personal', 'Cumpleaños', 'Vacaciones', 'Otro']

const pad = (n) => String(n).padStart(2, '0')
const toInputDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const toInputTime = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-ola-bruma/60 px-4 py-3 text-base focus:border-ola-indigo focus:bg-white focus:outline-none'

/** Hoja inferior para crear o editar un evento. */
function EventForm({ initialEvent, defaultDate, defaultHour, onSave, onDelete, onClose }) {
  const isEditing = Boolean(initialEvent)
  const [title, setTitle] = useState(initialEvent?.title ?? '')
  const [day, setDay] = useState(toInputDate(initialEvent?.date ?? defaultDate))
  const [time, setTime] = useState(
    initialEvent ? toInputTime(initialEvent.date) : `${pad(defaultHour ?? 9)}:00`,
  )
  const [category, setCategory] = useState(initialEvent?.category ?? 'Trabajo')
  const [color, setColor] = useState(initialEvent?.color ?? 'bg-ola-azul')

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !day || !time) return
    const [y, m, d] = day.split('-').map(Number)
    const [h, min] = time.split(':').map(Number)
    onSave({
      ...initialEvent,
      title: title.trim(),
      date: new Date(y, m - 1, d, h, min),
      category,
      color,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-ola-indigo/40 sm:items-center sm:p-4"
    >
      <motion.form
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-form-title"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 380, damping: 36 }}
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="max-h-[92dvh] w-full max-w-md space-y-4 overflow-y-auto rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl"
      >
        <div aria-hidden className="mx-auto -mt-1 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />

        <div className="flex items-center justify-between">
          <h2 id="event-form-title" className="text-xl font-bold">
            {isEditing ? 'Editar evento' : 'Nuevo evento'}
          </h2>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="grid h-9 w-9 place-items-center rounded-full bg-ola-bruma text-slate-500">
            ✕
          </button>
        </div>

        <div>
          <label htmlFor="event-title" className="mb-1.5 block text-sm font-semibold text-slate-600">Título</label>
          <input
            id="event-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="¿Qué tienes?"
            className={inputClass}
            autoFocus={!isEditing}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="event-day" className="mb-1.5 block text-sm font-semibold text-slate-600">Fecha</label>
            <input id="event-day" type="date" required value={day} onChange={(e) => setDay(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label htmlFor="event-time" className="mb-1.5 block text-sm font-semibold text-slate-600">Hora</label>
            <input id="event-time" type="time" required value={time} onChange={(e) => setTime(e.target.value)} className={inputClass} />
          </div>
        </div>

        <div>
          <label htmlFor="event-category" className="mb-1.5 block text-sm font-semibold text-slate-600">Categoría</label>
          <select id="event-category" value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        <fieldset>
          <legend className="mb-1.5 block text-sm font-semibold text-slate-600">Color</legend>
          <div className="flex justify-between">
            {COLORS.map(c => (
              <button
                key={c.value}
                type="button"
                onClick={() => setColor(c.value)}
                aria-label={c.name}
                aria-pressed={color === c.value}
                className={`h-10 w-10 rounded-full ${c.value} transition ${
                  color === c.value ? 'ring-2 ring-ola-indigo ring-offset-2' : ''
                }`}
              />
            ))}
          </div>
        </fieldset>

        <div className="flex gap-2 pt-2">
          {isEditing && (
            <button
              type="button"
              onClick={() => onDelete(initialEvent.id)}
              className="rounded-xl bg-ola-rosa/20 px-4 py-3 font-semibold text-ola-fresa active:bg-ola-rosa/40"
            >
              Borrar
            </button>
          )}
          <button type="submit" className="flex-1 rounded-xl bg-ola-indigo py-3 font-semibold text-white active:bg-ola-noche">
            {isEditing ? 'Guardar' : 'Crear evento'}
          </button>
        </div>
      </motion.form>
    </motion.div>
  )
}

export default EventForm
