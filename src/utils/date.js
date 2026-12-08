// Utilidades de fechas. Las semanas empiezan en lunes.

export const isSameDay = (a, b) => a.toDateString() === b.toDateString()

export const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

export const addDays = (d, n) => {
  const r = new Date(d)
  r.setDate(r.getDate() + n)
  return r
}

// Suma meses sin desbordar: 31 de enero + 1 mes = 28/29 de febrero.
export const addMonths = (d, n) => {
  const r = new Date(d.getFullYear(), d.getMonth() + n, 1)
  const last = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate()
  r.setDate(Math.min(d.getDate(), last))
  return r
}

export const startOfWeek = (d) => {
  const r = startOfDay(d)
  r.setDate(r.getDate() - ((r.getDay() + 6) % 7))
  return r
}

export const formatTime = (d) =>
  d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })

export const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1)

export const itemsOn = (items, day) => items.filter(item => isSameDay(item.date, day))

// Para <input type="date">: 'AAAA-MM-DD' en hora local, y al revés.
const pad = (n) => String(n).padStart(2, '0')
export const toInputDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const fromInputDate = (value) => {
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const eventsOn = (events, day) =>
  events.filter(e => isSameDay(e.date, day)).sort((a, b) => a.date - b.date)

// Índice absoluto de mes (año * 12 + mes) y su inversa.
export const monthIndex = (d) => d.getFullYear() * 12 + d.getMonth()

export const fromMonthIndex = (index, day = 1) => {
  const year = Math.floor(index / 12)
  const month = ((index % 12) + 12) % 12
  const last = new Date(year, month + 1, 0).getDate()
  return new Date(year, month, Math.min(day, last))
}
