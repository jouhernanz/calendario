import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { isSameDay } from '../utils/date'

const NOTE_COLORS = ['bg-amber-100', 'bg-sky-100', 'bg-rose-100', 'bg-emerald-100', 'bg-violet-100']

function Notes({ notes, selectedDate, onAddNote, onDeleteNote }) {
  const [text, setText] = useState('')
  const dayNotes = notes.filter(n => isSameDay(n.date, selectedDate))
  const dayLabel = selectedDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAddNote({ text: text.trim(), date: selectedDate })
    setText('')
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="space-y-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder={`Escribe una nota para el ${dayLabel}…`}
          aria-label="Nueva nota"
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base focus:border-slate-900 focus:bg-white focus:outline-none"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="w-full rounded-xl bg-slate-900 py-3 font-semibold text-white active:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400"
        >
          Guardar nota
        </button>
      </form>

      {dayNotes.length > 0 ? (
        <ul className="grid grid-cols-2 gap-2">
          <AnimatePresence initial={false}>
            {dayNotes.map(note => (
              <motion.li
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`relative min-h-24 rounded-2xl p-3 pr-8 text-sm ${NOTE_COLORS[note.id % NOTE_COLORS.length]}`}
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
        <p className="py-2 text-center text-sm text-slate-400">Sin notas para este día</p>
      )}
    </div>
  )
}

export default Notes
