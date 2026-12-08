import { useEffect, useRef } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
]

const COLORS = [
  '#e11d48', '#f97316', '#eab308', '#a3e635', '#22c55e', '#2dd4bf',
  '#38bdf8', '#2563eb', '#4f46e5', '#9333ea', '#c026d3', '#ec4899',
]

const STEP = 360 / MONTHS.length
const CARD_W = 116
const CARD_H = 148
const RADIUS = Math.round(CARD_W / 2 / Math.tan(Math.PI / MONTHS.length)) + 18
const SPRING = { type: 'spring', stiffness: 140, damping: 22 }

// Mes absoluto más cercano a `value` que cae en el mes `i` (0-11).
const nearestIndex = (value, i) => {
  const offset = ((((i - value) % 12) + 18) % 12) - 6
  return value + offset
}

/**
 * Carrusel 3D en forma de anillo con los 12 meses.
 * `value` es el mes absoluto (año * 12 + mes) que queda en el centro.
 */
function MonthCarousel({ value, onChange, onOpen }) {
  const rotation = useMotionValue(-value * STEP)
  const ringTransform = useTransform(
    rotation,
    r => `translateZ(${-RADIUS}px) rotateY(${r}deg)`,
  )
  const gesture = useRef({ start: 0, moved: false })

  useEffect(() => {
    const controls = animate(rotation, -value * STEP, SPRING)
    return () => controls.stop()
  }, [value, rotation])

  const handlePanStart = () => {
    gesture.current = { start: rotation.get(), moved: true }
  }

  const handlePan = (_, info) => {
    rotation.set(gesture.current.start + info.offset.x * 0.35)
  }

  const handlePanEnd = (_, info) => {
    // Deslizar a la izquierda = meses siguientes. Basta un gesto corto para
    // pasar un mes; un gesto rápido avanza uno más; nunca más de 3 de golpe.
    const dx = info.offset.x
    let jump = Math.round((-dx * 0.35) / STEP)
    if (jump === 0 && Math.abs(dx) > 30) jump = dx < 0 ? 1 : -1
    if (jump !== 0 && Math.abs(info.velocity.x) > 800 && Math.sign(-info.velocity.x) === Math.sign(jump)) {
      jump += Math.sign(jump)
    }
    const next = value + Math.max(-3, Math.min(3, jump))
    if (next === value) animate(rotation, -value * STEP, SPRING)
    else onChange(next)
  }

  const handleCardClick = (index) => {
    if (gesture.current.moved) return
    if (index === value) onOpen?.()
    else onChange(index)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') onChange(value - 1)
    if (e.key === 'ArrowRight') onChange(value + 1)
  }

  return (
    <motion.div
      role="group"
      aria-roledescription="carrusel"
      aria-label="Meses"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={() => { gesture.current.moved = false }}
      onPanStart={handlePanStart}
      onPan={handlePan}
      onPanEnd={handlePanEnd}
      className="relative h-[200px] cursor-grab select-none overflow-hidden active:cursor-grabbing focus:outline-none"
      style={{ perspective: 900, touchAction: 'pan-y' }}
    >
      {/* Marco del mes seleccionado */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-slate-300 bg-white/40"
        style={{ width: CARD_W + 26, height: CARD_H + 26 }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 h-0 w-0"
        style={{ transformStyle: 'preserve-3d', transform: ringTransform }}
      >
        {MONTHS.map((name, i) => {
          const index = nearestIndex(value, i)
          const isCurrent = index === value
          return (
            <button
              key={name}
              type="button"
              onClick={() => handleCardClick(index)}
              aria-label={`${name} ${Math.floor(index / 12)}`}
              aria-current={isCurrent ? 'date' : undefined}
              tabIndex={-1}
              className="absolute left-0 top-0 flex flex-col items-center justify-center rounded-xl border border-black/40 text-white opacity-90 shadow-lg"
              style={{
                width: CARD_W,
                height: CARD_H,
                marginLeft: -CARD_W / 2,
                marginTop: -CARD_H / 2,
                backgroundColor: COLORS[i],
                transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px)`,
              }}
            >
              <span aria-hidden className="absolute inset-3 rounded-lg bg-white/15" />
              <span className="relative font-serif text-6xl leading-none drop-shadow">{i + 1}</span>
              <span className="relative mt-2 text-[11px] font-semibold uppercase tracking-[0.18em]">
                {name}
              </span>
              <span className="relative text-[11px] opacity-80">{Math.floor(index / 12)}</span>
            </button>
          )
        })}
      </motion.div>
    </motion.div>
  )
}

export default MonthCarousel
