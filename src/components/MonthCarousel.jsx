import { useEffect, useRef } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
]

// Degradado de la paleta "ola": del rosa del atardecer al índigo del mar y vuelta.
const COLORS = [
  '#2E3A8C', '#3B4FB0', '#4C67C9', '#6E86D8', '#8E97DE', '#A7A9E6',
  '#C79BD6', '#E48AA8', '#EF9A86', '#E4799A', '#C9456E', '#5B4BA8',
]

const STEP = 360 / MONTHS.length
const CARD_W = 78
const CARD_H = 100
const RADIUS = Math.round(CARD_W / 2 / Math.tan(Math.PI / MONTHS.length)) + 12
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
      className="relative h-[136px] cursor-grab select-none overflow-hidden active:cursor-grabbing focus:outline-none"
      style={{ perspective: 900, touchAction: 'pan-y' }}
    >
      {/* Marco del mes seleccionado */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-ola-noche/20"
        style={{ width: CARD_W + 16, height: CARD_H + 16 }}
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
              className="absolute left-0 top-0 flex flex-col items-center justify-center rounded-lg border border-black/20 text-white opacity-90 shadow-md"
              style={{
                width: CARD_W,
                height: CARD_H,
                marginLeft: -CARD_W / 2,
                marginTop: -CARD_H / 2,
                backgroundColor: COLORS[i],
                transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px)`,
              }}
            >
              <span aria-hidden className="absolute inset-2 rounded-md bg-white/15" />
              <span className="relative font-display text-4xl font-light leading-none">{i + 1}</span>
              <span className="relative mt-1 text-[8px] font-medium uppercase tracking-[0.16em]">
                {name}
              </span>
              <span className="relative text-[8px] opacity-80">{Math.floor(index / 12)}</span>
            </button>
          )
        })}
      </motion.div>
    </motion.div>
  )
}

export default MonthCarousel
