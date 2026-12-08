import { useLayoutEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue } from 'framer-motion'
import { addMonths, capitalize, monthIndex } from '../utils/date'
import MonthView from './views/MonthView'

const SLIDE = 0.8 // ancho de cada mes respecto al contenedor; el resto deja asomar a los vecinos
const GAP = 20
const SPRING = { type: 'spring', stiffness: 300, damping: 34 }

function MonthHeader({ date }) {
  const year = String(date.getFullYear())
  return (
    <div className="mb-4 flex items-end justify-between font-display font-light">
      <h2 className="leading-none">
        <span className="block text-lg tabular-nums">{String(date.getMonth() + 1).padStart(2, '0')}</span>
        <span className="block text-2xl">{capitalize(date.toLocaleDateString('es-ES', { month: 'long' }))}</span>
      </h2>
      <span aria-label={`Año ${year}`} className="text-right text-sm leading-[0.95] tabular-nums">
        {year.slice(0, 2)}<br />{year.slice(2)}
      </span>
    </div>
  )
}

/**
 * Carrusel horizontal de meses: el mes actual en el centro y el anterior y el
 * siguiente asomando a los lados. Se desliza con el dedo o tocando un vecino.
 */
function MonthSlider({ selectedDate, onChangeMonth, events, tasks, notes, onSelectDate }) {
  const wrapRef = useRef(null)
  const [width, setWidth] = useState(0)
  const x = useMotionValue(0)
  const selfMove = useRef(false)
  const dragged = useRef(false)
  const current = monthIndex(selectedDate)
  const previous = useRef(current)

  const slideW = width * SLIDE
  const step = slideW + GAP
  const base = -step + (width - slideW) / 2

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(wrapRef.current)
    return () => observer.disconnect()
  }, [])

  // Al cambiar de mes desde fuera (carrusel de arriba, Hoy…) la cuadrícula también se desliza.
  useLayoutEffect(() => {
    const dir = Math.sign(current - previous.current)
    previous.current = current
    if (selfMove.current || dir === 0) {
      selfMove.current = false
      x.set(base)
      return
    }
    x.set(base + dir * step)
    const controls = animate(x, base, SPRING)
    return () => controls.stop()
  }, [current, base, step, x])

  const goTo = (dir) => {
    selfMove.current = true
    animate(x, base - dir * step, SPRING).then(() => onChangeMonth(dir))
  }

  const handleDragEnd = (_, info) => {
    const dx = info.offset.x
    if (dx < -width * 0.18 || info.velocity.x < -500) goTo(1)
    else if (dx > width * 0.18 || info.velocity.x > 500) goTo(-1)
    else animate(x, base, SPRING)
  }

  return (
    <div ref={wrapRef} className="-mx-5 overflow-hidden">
      {width > 0 && (
        <motion.div
          className="flex"
          style={{ x, gap: GAP }}
          drag="x"
          dragDirectionLock
          dragMomentum={false}
          onPointerDown={() => { dragged.current = false }}
          onDragStart={() => { dragged.current = true }}
          onDragEnd={handleDragEnd}
        >
          {[-1, 0, 1].map(offset => {
            const date = offset === 0 ? selectedDate : addMonths(selectedDate, offset)
            const isCenter = offset === 0
            return (
              <div
                key={monthIndex(date)}
                style={{ width: slideW }}
                className={`shrink-0 transition-opacity duration-300 ${isCenter ? '' : 'cursor-pointer opacity-30'}`}
                aria-hidden={!isCenter}
                onClick={isCenter ? undefined : () => { if (!dragged.current) goTo(offset) }}
              >
                <MonthHeader date={date} />
                <MonthView
                  selectedDate={date}
                  events={events}
                  tasks={tasks}
                  notes={notes}
                  onSelectDate={onSelectDate}
                  muted={!isCenter}
                />
              </div>
            )
          })}
        </motion.div>
      )}
    </div>
  )
}

export default MonthSlider
