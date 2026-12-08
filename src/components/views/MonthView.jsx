import { addDays, eventsOn, isSameDay, itemsOn, startOfWeek } from '../../utils/date'

const WEEKDAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do']

/**
 * Cuadrícula minimalista de un mes: solo números, sin recuadros.
 * Con `muted` se dibuja como vecino del carrusel (sin selección ni clics).
 */
function MonthView({ selectedDate, events, tasks, notes, onSelectDate, muted = false }) {
  const month = selectedDate.getMonth()
  const start = startOfWeek(new Date(selectedDate.getFullYear(), month, 1))
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i))
  const today = new Date()

  return (
    <div className="font-display">
      <div className="mb-2 grid grid-cols-7">
        {WEEKDAYS.map(day => (
          <div key={day} className="text-center text-xs font-light opacity-70">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {days.map(day => {
          // Los días de otros meses dejan el hueco vacío (6 filas fijas para que el carrusel no salte).
          if (day.getMonth() !== month) return <div key={day.toISOString()} aria-hidden className="h-9" />

          const isSelected = !muted && isSameDay(day, selectedDate)
          const isToday = isSameDay(day, today)
          const dayEvents = eventsOn(events, day)
          const pendingTasks = itemsOn(tasks, day).filter(t => !t.completed).length
          const hasNotes = itemsOn(notes, day).length > 0

          let numberClass = 'font-light'
          if (isToday) numberClass = 'font-medium text-ola-fresa'
          if (isSelected) numberClass = 'font-medium ring-1 ring-ola-noche'

          return (
            <button
              key={day.toISOString()}
              type="button"
              tabIndex={muted ? -1 : 0}
              onClick={muted ? undefined : () => onSelectDate(day)}
              aria-label={day.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
              aria-pressed={isSelected}
              className="relative flex h-9 items-start justify-center"
            >
              <span className={`grid h-7 w-7 place-items-center rounded-full text-sm tabular-nums transition ${numberClass}`}>
                {day.getDate()}
              </span>
              <span className="absolute bottom-0 flex gap-[3px]">
                {dayEvents.slice(0, 2).map(e => (
                  <span key={e.id} className={`h-1 w-1 rounded-full ${e.color}`} />
                ))}
                {pendingTasks > 0 && <span className="h-1 w-1 rounded-[1px] bg-ola-fresa" />}
                {hasNotes && <span className="h-1 w-1 rotate-45 bg-ola-coral" />}
              </span>
            </button>
          )
        })}
      </div>

      {!muted && (
        <div className="mt-3 flex justify-center gap-4 font-sans text-[10px] opacity-70">
          <span className="flex items-center gap-1"><span className="h-1 w-1 rounded-full bg-ola-azul" />Evento</span>
          <span className="flex items-center gap-1"><span className="h-1 w-1 rounded-[1px] bg-ola-fresa" />Tarea</span>
          <span className="flex items-center gap-1"><span className="h-1 w-1 rotate-45 bg-ola-coral" />Nota</span>
        </div>
      )}
    </div>
  )
}

export default MonthView
