import { addDays, eventsOn, formatTime, isSameDay, startOfWeek } from '../../utils/date'

function WeekView({ selectedDate, events, onSelectDate }) {
  const start = startOfWeek(selectedDate)
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i))
  const today = new Date()

  return (
    <div className="space-y-1">
      {days.map(day => {
        const dayEvents = eventsOn(events, day)
        const isSelected = isSameDay(day, selectedDate)
        const isToday = isSameDay(day, today)

        return (
          <button
            key={day.toISOString()}
            type="button"
            onClick={() => onSelectDate(day)}
            aria-pressed={isSelected}
            className={`flex w-full gap-3 rounded-2xl p-2.5 text-left transition-colors ${
              isSelected ? 'bg-slate-100' : 'active:bg-slate-50'
            }`}
          >
            <div className="w-10 shrink-0 text-center">
              <div className="text-[11px] font-semibold uppercase text-slate-400">
                {day.toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', '')}
              </div>
              <div className={`text-xl font-bold ${isToday ? 'text-rose-600' : ''}`}>{day.getDate()}</div>
            </div>
            <div className="min-w-0 flex-1 space-y-1 py-1">
              {dayEvents.length > 0 ? (
                dayEvents.map(e => (
                  <div key={e.id} className="flex items-center gap-2 text-sm">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${e.color}`} />
                    <span className="tabular-nums text-slate-500">{formatTime(e.date)}</span>
                    <span className="truncate">{e.title}</span>
                  </div>
                ))
              ) : (
                <div className="text-sm text-slate-300">Sin eventos</div>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}

export default WeekView
