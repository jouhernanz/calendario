import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { fromInputDate, isSameDay, toInputDate } from '../utils/date'


function Notes({ notes, selectedDate, onAddNote, onDeleteNote }) {
  const [text, setText] = useState('')
  const [day, setDay] = useState(toInputDate(selectedDate))
  const dayNotes = notes.filter(n => isSameDay(n.date, selectedDate))

  // La fecha del formulario sigue al día que eliges en el calendario.
  useEffect(() => setDay(toInputDate(selectedDate)), [selectedDate])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim() || !day) return
    onAddNote({ text: text.trim(), date: fromInputDate(day) })
    setText('')
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="space-y-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="Escribe una nota…"
          aria-label="Nueva nota"
          className="w-full resize-none border-0 border-b border-ola-noche/25 bg-transparent px-0 py-2 font-light placeholder:text-ola-noche/40 text-base focus:border-ola-noche focus:outline-none focus:ring-0"
        />
        <div className="flex gap-2">
          <input
            type="date"
            required
            value={day}
            onChange={(e) => setDay(e.target.value)}
            aria-label="Fecha de la nota"
            className="min-w-0 flex-1 border-0 border-b border-ola-noche/25 bg-transparent px-0 py-2 font-light placeholder:text-ola-noche/40 text-base focus:border-ola-noche focus:outline-none focus:ring-0"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="px-2 font-medium text-ola-indigo underline-offset-4 active:underline disabled:text-ola-noche/30"
          >
            Guardar
          </button>
        </div>
      </form>

      {dayNotes.length > 0 ? (
        <ul className="space-y-1">
          <AnimatePresence initial={false}>
            {dayNotes.map(note => (
              <motion.li
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`relative border-l-2 border-ola-coral py-1 pl-3 pr-9 text-sm font-light`}
              >
                <p className="whitespace-pre-wrap break-words">{note.text}</p>
                <button
                  type="button"
                  onClick={() => onDeleteNote(note.id)}
                  aria-label="Borrar nota"
                  className="absolute right-1 top-1 grid h-8 w-8 place-items-center rounded-full text-slate-500 active:bg-black/5"
                >
                  ✕
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <p className="py-2 text-center text-sm font-light opacity-50">Sin notas para este día</p>
      )}
    </div>
  )
}

export default Notes
