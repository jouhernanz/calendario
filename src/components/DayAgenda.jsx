import { capitalize, formatTime } from '../utils/date'

function DayAgenda({ date, events, onEditEvent, onNewEvent }) {
  const title = capitalize(date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }))

  return (
    <section>
      <h2 className="mb-3 font-display text-xl font-light">{title}</h2>
      {events.length > 0 ? (
        <ul className="space-y-2">
          {events.map(e => (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => onEditEvent(e)}
                className="flex w-full items-center gap-3 py-2 text-left active:bg-ola-bruma"
              >
                <span className={`h-10 w-1.5 shrink-0 rounded-full ${e.color}`} />
                <span className="w-12 shrink-0 text-sm font-light tabular-nums opacity-70">
                  {formatTime(e.date)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{e.title}</span>
                  <span className="block text-xs text-slate-500">{e.category}</span>
                </span>
                <span aria-hidden className="text-slate-300">›</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <button
          type="button"
          onClick={onNewEvent}
          className="w-full py-2 text-left text-sm font-medium text-ola-indigo active:bg-ola-bruma"
        >
          Sin eventos · Añadir uno
        </button>
      )}
    </section>
  )
}

export default DayAgenda
