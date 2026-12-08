import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { addDays, addMonths, capitalize, monthIndex, startOfDay, startOfWeek } from '../utils/date'
import MonthView from './views/MonthView'
import WeekView from './views/WeekView'
import DayView from './views/DayView'

const shortDate = (d) => d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })

function getLabel(view, date) {
  if (view === 'month') {
    return capitalize(date.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }))
  }
  if (view === 'week') {
    const start = startOfWeek(date)
    return `${shortDate(start)} – ${shortDate(addDays(start, 6))}`
  }
  return capitalize(date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }))
}

// Número que identifica el periodo visible (mes, semana o día) y crece con el tiempo.
function getPeriod(view, date) {
  if (view === 'month') return monthIndex(date)
  if (view === 'week') return startOfWeek(date).getTime()
  return startOfDay(date).getTime()
}

// Cada periodo entra desde el lado hacia el que avanzas, como un carrusel.
const slide = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : dir < 0 ? '-100%' : 0, opacity: dir === 0 ? 0 : 1 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? '-100%' : dir < 0 ? '100%' : 0, opacity: dir === 0 ? 0 : 1 }),
}

function Calendar({ view, selectedDate, onSelectDate, events, onEditEvent, onNewEvent }) {
  const period = getPeriod(view, selectedDate)
  const last = useRef({ view, period, dir: 0 })
  if (last.current.view !== view) {
    last.current = { view, period, dir: 0 }
  } else if (last.current.period !== period) {
    last.current = { view, period, dir: Math.sign(period - last.current.period) }
  }
  const dir = last.current.dir

  const move = (dir) => {
    if (view === 'month') onSelectDate(addMonths(selectedDate, dir))
    else onSelectDate(addDays(selectedDate, view === 'week' ? 7 * dir : dir))
  }

  const navButton = 'grid h-10 w-10 place-items-center rounded-full text-2xl text-slate-500 transition active:bg-slate-100'

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <button type="button" aria-label="Anterior" onClick={() => move(-1)} className={navButton}>‹</button>
        <h2 className="text-base font-semibold">{getLabel(view, selectedDate)}</h2>
        <button type="button" aria-label="Siguiente" onClick={() => move(1)} className={navButton}>›</button>
      </div>

      {/* Deslizar a los lados cambia de mes, semana o día */}
      <div className="relative overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout" custom={dir}>
      <motion.div
        key={`${view}-${period}`}
        custom={dir}
        variants={slide}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ x: { type: 'spring', stiffness: 320, damping: 34 }, opacity: { duration: 0.2 } }}
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        dragSnapToOrigin
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) move(1)
          else if (info.offset.x > 60) move(-1)
        }}
      >
        {view === 'month' && (
          <MonthView selectedDate={selectedDate} events={events} onSelectDate={onSelectDate} />
        )}
        {view === 'week' && (
          <WeekView selectedDate={selectedDate} events={events} onSelectDate={onSelectDate} />
        )}
        {view === 'day' && (
          <DayView
            selectedDate={selectedDate}
            events={events}
            onEditEvent={onEditEvent}
            onNewEvent={onNewEvent}
          />
        )}
      </motion.div>
      </AnimatePresence>
      </div>
    </div>
  )
}

export default Calendar
