import { capitalize, formatTime } from '../utils/date'

function DayAgenda({ date, events, onEditEvent, onNewEvent }) {
  const title = capitalize(date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }))

  return (
    <section className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <h2 className="mb-3 text-lg font-bold">{title}</h2>
      {events.length > 0 ? (
        <ul className="space-y-2">
          {events.map(e => (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => onEditEvent(e)}
                className="flex w-full items-center gap-3 rounded-2xl bg-slate-50 p-3 text-left active:bg-slate-100"
              >
                <span className={`h-10 w-1.5 shrink-0 rounded-full ${e.color}`} />
                <span className="w-12 shrink-0 text-sm font-semibold tabular-nums text-slate-500">
                  {formatTime(e.date)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{e.title}</span>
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
          className="w-full rounded-2xl border-2 border-dashed border-slate-200 py-5 text-sm font-medium text-slate-400 active:bg-slate-50"
        >
          Sin eventos · Añadir uno
        </button>
      )}
    </section>
  )
}

export default DayAgenda
