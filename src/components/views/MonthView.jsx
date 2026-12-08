import { addDays, eventsOn, isSameDay, startOfWeek } from '../../utils/date'

const WEEKDAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D']

function MonthView({ selectedDate, events, onSelectDate }) {
  const month = selectedDate.getMonth()
  const start = startOfWeek(new Date(selectedDate.getFullYear(), month, 1))
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i))
  // Si la última fila es entera del mes siguiente, se quita.
  const visibleDays = days[35].getMonth() !== month ? days.slice(0, 35) : days
  const today = new Date()

  return (
    <div>
      <div className="mb-1 grid grid-cols-7">
        {WEEKDAYS.map(day => (
          <div key={day} className="py-1 text-center text-xs font-semibold text-slate-400">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {visibleDays.map(day => {
          const inMonth = day.getMonth() === month
          const isSelected = isSameDay(day, selectedDate)
          const isToday = isSameDay(day, today)
          const dayEvents = eventsOn(events, day)

          let numberClass = inMonth ? 'text-slate-800' : 'text-slate-300'
          if (isToday) numberClass = 'text-rose-600 font-bold'
          if (isSelected) numberClass = 'bg-slate-900 text-white font-bold'

          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => onSelectDate(day)}
              aria-label={day.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
              aria-pressed={isSelected}
              className="flex h-12 flex-col items-center justify-start gap-0.5 pt-1"
            >
              <span className={`grid h-8 w-8 place-items-center rounded-full text-sm transition-colors ${numberClass}`}>
                {day.getDate()}
              </span>
              <span className="flex h-1.5 gap-0.5">
                {dayEvents.slice(0, 3).map(e => (
                  <span key={e.id} className={`h-1.5 w-1.5 rounded-full ${e.color}`} />
                ))}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default MonthView
