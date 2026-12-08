import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocalStorage } from './hooks/useLocalStorage'
import { addDays, eventsOn, fromMonthIndex, monthIndex, startOfDay } from './utils/date'
import MonthCarousel from './components/MonthCarousel'
import Navigation from './components/Navigation'
import Calendar from './components/Calendar'
import DayAgenda from './components/DayAgenda'
import TaskList from './components/TaskList'
import EventForm from './components/EventForm'
import Notes from './components/Notes'

const at = (days, hours, minutes = 0) => {
  const d = addDays(startOfDay(new Date()), days)
  d.setHours(hours, minutes)
  return d
}

const SAMPLE_EVENTS = [
  { id: 1, title: 'Reunión de equipo', date: at(0, 10), color: 'bg-ola-azul', category: 'Trabajo' },
  { id: 2, title: 'Almuerzo con cliente', date: at(2, 14), color: 'bg-ola-lavanda', category: 'Reunión' },
]

const SAMPLE_TASKS = [
  { id: 1, title: 'Completar proyecto', date: at(0, 9), completed: false, category: 'Trabajo' },
  { id: 2, title: 'Comprar comida', date: at(1, 9), completed: false, category: 'Compras' },
]

function App() {
  const [view, setView] = useState('month')
  const [selectedDate, setSelectedDate] = useState(() => startOfDay(new Date()))
  const [events, setEvents] = useLocalStorage('calendario:eventos', SAMPLE_EVENTS)
  const [tasks, setTasks] = useLocalStorage('calendario:tareas', SAMPLE_TASKS)
  const [notes, setNotes] = useLocalStorage('calendario:notas', [])
  // null = cerrado; { event?, date, hour? } = abierto (con event = editar)
  const [form, setForm] = useState(null)

  const openNewEvent = (date = selectedDate, hour) => setForm({ date, hour })
  const openEditEvent = (event) => setForm({ event, date: event.date })

  const saveEvent = (event) => {
    setEvents(prev =>
      event.id
        ? prev.map(e => (e.id === event.id ? event : e))
        : [...prev, { ...event, id: Date.now() }],
    )
    setSelectedDate(startOfDay(event.date))
    setForm(null)
  }

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id))
    setForm(null)
  }

  // Al crear algo en otra fecha, el calendario salta a ese día para verlo.
  const addTask = (task) => {
    setTasks(prev => [...prev, { ...task, id: Date.now() }])
    setSelectedDate(startOfDay(task.date))
  }
  const toggleTask = (id) =>
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)))
  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id))

  const addNote = (note) => {
    setNotes(prev => [...prev, { ...note, id: Date.now() }])
    setSelectedDate(startOfDay(note.date))
  }
  const deleteNote = (id) => setNotes(prev => prev.filter(n => n.id !== id))

  const changeMonth = (index) => setSelectedDate(fromMonthIndex(index, selectedDate.getDate()))
  const goToToday = () => setSelectedDate(startOfDay(new Date()))

  return (
    <div className="min-h-dvh bg-ola-cielo text-ola-noche">
      <div className="mx-auto max-w-md pb-32">
        <header className="flex items-end justify-between px-5 pb-1 pt-[max(1.25rem,env(safe-area-inset-top))]">
          <div>
            <p className="font-display text-[11px] uppercase tracking-[0.3em] text-ola-azul">
              {selectedDate.getFullYear()}
            </p>
            <h1 className="font-display text-2xl font-light">Calendario</h1>
          </div>
          <button
            type="button"
            onClick={goToToday}
            className="rounded-full border border-ola-noche/30 px-3 py-1 text-xs font-medium transition active:scale-95"
          >
            Hoy
          </button>
        </header>

        <MonthCarousel
          value={monthIndex(selectedDate)}
          onChange={changeMonth}
          onOpen={() => setView('month')}
        />

        <main className="space-y-8 px-5">
          <Navigation view={view} setView={setView} />

          <section>
            <Calendar
              view={view}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              events={events}
              tasks={tasks}
              notes={notes}
              onEditEvent={openEditEvent}
              onNewEvent={openNewEvent}
            />
          </section>

          {view !== 'day' && (
            <DayAgenda
              date={selectedDate}
              events={eventsOn(events, selectedDate)}
              onEditEvent={openEditEvent}
              onNewEvent={() => openNewEvent()}
            />
          )}

          <section>
            <h2 className="mb-3 font-display text-xl font-light">Tareas</h2>
            <TaskList
              tasks={tasks}
              selectedDate={selectedDate}
              onAddTask={addTask}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
            />
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-light">Notas</h2>
            <Notes
              notes={notes}
              selectedDate={selectedDate}
              onAddNote={addNote}
              onDeleteNote={deleteNote}
            />
          </section>
        </main>
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={() => openNewEvent()}
        aria-label="Nuevo evento"
        className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-ola-indigo text-3xl font-light text-white shadow-xl shadow-ola-rosa/50"
      >
        +
      </motion.button>

      <AnimatePresence>
        {form && (
          <EventForm
            key="event-form"
            initialEvent={form.event}
            defaultDate={form.date}
            defaultHour={form.hour}
            onSave={saveEvent}
            onDelete={deleteEvent}
            onClose={() => setForm(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
