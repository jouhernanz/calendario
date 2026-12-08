import { useEffect, useRef } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
]

const STEP = 360 / MONTHS.length
const CARD_W = 78
const CARD_H = 100
const RADIUS = Math.round(CARD_W / 2 / Math.tan(Math.PI / MONTHS.length)) + 12
const SPRING = { type: 'spring', stiffness: 140, damping: 22 }

// Un mes del anillo, sin recuadro: solo número y nombre. Se desvanece al girar hacia atrás.
function MonthItem({ name, i, index, isCurrent, rotation, onClick }) {
  const opacity = useTransform(rotation, r => {
    const angle = ((((i * STEP + r) % 360) + 540) % 360) - 180
    return Math.max(0, 1 - Math.abs(angle) / 75)
  })

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`${name} ${Math.floor(index / 12)}`}
      aria-current={isCurrent ? 'date' : undefined}
      tabIndex={-1}
      className="absolute left-0 top-0 flex flex-col items-center justify-center font-display text-ola-noche"
      style={{
        width: CARD_W,
        height: CARD_H,
        marginLeft: -CARD_W / 2,
        marginTop: -CARD_H / 2,
        opacity,
        backfaceVisibility: 'hidden',
        transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px)`,
      }}
    >
      <span className={`text-4xl leading-none tabular-nums ${isCurrent ? 'font-normal' : 'font-light'}`}>
        {String(i + 1).padStart(2, '0')}
      </span>
      <span className="mt-1 text-[10px] font-light uppercase tracking-[0.18em]">{name}</span>
      <span className="text-[9px] font-light opacity-60">{Math.floor(index / 12)}</span>
    </motion.button>
  )
}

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
      <motion.div
        className="absolute left-1/2 top-1/2 h-0 w-0"
        style={{ transformStyle: 'preserve-3d', transform: ringTransform }}
      >
        {MONTHS.map((name, i) => {
          const index = nearestIndex(value, i)
          return (
            <MonthItem
              key={name}
              name={name}
              i={i}
              index={index}
              isCurrent={index === value}
              rotation={rotation}
              onClick={() => handleCardClick(index)}
            />
          )
        })}
      </motion.div>

      {/* Línea fina bajo el mes elegido, como la de las pestañas */}
      <div aria-hidden className="pointer-events-none absolute bottom-2 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-ola-noche" />
    </motion.div>
  )
}

export default MonthCarousel
