import { useEffect, useRef } from 'react'
import { eventsOn, formatTime } from '../../utils/date'

const HOURS = Array.from({ length: 24 }, (_, i) => i)
const ROW_HEIGHT = 56

function DayView({ selectedDate, events, onEditEvent, onNewEvent }) {
  const scrollRef = useRef(null)
  const dayEvents = eventsOn(events, selectedDate)
  const firstHour = dayEvents.length > 0 ? dayEvents[0].date.getHours() : 8

  // Al abrir un día, empieza en su primer evento (o a las 8:00).
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = Math.max(0, firstHour - 1) * ROW_HEIGHT
  }, [selectedDate, firstHour])

  return (
    <div ref={scrollRef} className="max-h-[55vh] overflow-y-auto pr-1">
      {HOURS.map(hour => {
        const hourEvents = dayEvents.filter(e => e.date.getHours() === hour)
        return (
          <div key={hour} className="flex gap-3 border-t border-slate-100" style={{ minHeight: ROW_HEIGHT }}>
            <div className="w-12 shrink-0 pt-1 text-right text-xs tabular-nums text-slate-400">
              {String(hour).padStart(2, '0')}:00
            </div>
            <div className="flex-1 space-y-1 py-1">
              {hourEvents.map(e => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => onEditEvent(e)}
                  className={`${e.color} flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-white shadow-sm active:opacity-80`}
                >
                  <span className="truncate font-semibold">{e.title}</span>
                  <span className="ml-2 shrink-0 text-xs tabular-nums opacity-90">{formatTime(e.date)}</span>
                </button>
              ))}
              {hourEvents.length === 0 && (
                <button
                  type="button"
                  onClick={() => onNewEvent(selectedDate, hour)}
                  aria-label={`Nuevo evento a las ${hour}:00`}
                  className="h-full min-h-[44px] w-full rounded-xl active:bg-slate-50"
                />
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default DayView
