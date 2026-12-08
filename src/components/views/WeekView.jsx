import { addDays, eventsOn, formatTime, isSameDay, itemsOn, startOfWeek } from '../../utils/date'

function WeekView({ selectedDate, events, tasks, notes, onSelectDate }) {
  const start = startOfWeek(selectedDate)
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i))
  const today = new Date()

  return (
    <div className="space-y-1">
      {days.map(day => {
        const dayEvents = eventsOn(events, day)
        const dayTasks = itemsOn(tasks, day)
        const dayNotes = itemsOn(notes, day)
        const isEmpty = dayEvents.length + dayTasks.length + dayNotes.length === 0
        const isSelected = isSameDay(day, selectedDate)
        const isToday = isSameDay(day, today)

        return (
          <button
            key={day.toISOString()}
            type="button"
            onClick={() => onSelectDate(day)}
            aria-pressed={isSelected}
            className={`flex w-full gap-3 py-2 text-left ${
              isSelected ? '' : ''
            }`}
          >
            <div className="w-10 shrink-0 text-center">
              <div className="text-[11px] font-light uppercase opacity-60">
                {day.toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', '')}
              </div>
              <div
                className={`mx-auto grid h-8 w-8 place-items-center rounded-full text-lg ${
                  isSelected ? 'font-medium ring-1 ring-ola-noche' : 'font-light'
                } ${isToday ? 'text-ola-fresa' : ''}`}
              >
                {day.getDate()}
              </div>
            </div>
            <div className="min-w-0 flex-1 space-y-1 py-1">
              {dayEvents.map(e => (
                <div key={e.id} className="flex items-center gap-2 text-sm">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${e.color}`} />
                  <span className="tabular-nums text-slate-500">{formatTime(e.date)}</span>
                  <span className="truncate">{e.title}</span>
                </div>
              ))}
              {dayTasks.map(t => (
                <div key={`t${t.id}`} className="flex items-center gap-2 text-sm">
                  <span aria-hidden className="w-2 shrink-0 text-center text-[10px] text-slate-500">{t.completed ? '✓' : '☐'}</span>
                  <span className={`truncate ${t.completed ? 'text-slate-400 line-through' : ''}`}>{t.title}</span>
                </div>
              ))}
              {dayNotes.map(n => (
                <div key={`n${n.id}`} className="flex items-center gap-2 text-sm text-slate-600">
                  <span aria-hidden className="h-2 w-2 shrink-0 rotate-45 bg-ola-coral" />
                  <span className="truncate italic">{n.text}</span>
                </div>
              ))}
              {isEmpty && <div className="text-sm font-light opacity-40">Nada planeado</div>}
            </div>
          </button>
        )
      })}
    </div>
  )
}

export default WeekView
