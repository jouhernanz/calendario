import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from './hooks/useScrollReveal'
import './styles/scroll-reveal.css'
import Calendar from './components/Calendar'
import EventForm from './components/EventForm'
import TaskList from './components/TaskList'
import Navigation from './components/Navigation'

function App() {
  const [view, setView] = useState('month')
  const [showEventForm, setShowEventForm] = useState(false)
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Reunión de Equipo',
      date: new Date(2026, 9, 8),
      color: 'bg-emerald-500',
      category: 'Trabajo'
    },
    {
      id: 2,
      title: 'Almuerzo con Cliente',
      date: new Date(2026, 9, 10),
      color: 'bg-blue-500',
      category: 'Reunión'
    }
  ])
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Completar proyecto', date: new Date(2026, 9, 8), completed: false, category: 'Trabajo' },
    { id: 2, title: 'Comprar comida', date: new Date(2026, 9, 9), completed: false, category: 'Personal' }
  ])
  const [selectedDate, setSelectedDate] = useState(new Date())

  const headerRef = useScrollReveal()
  const calendarRef = useScrollReveal({ threshold: 0.2 })
  const tasksSectionRef = useScrollReveal({ threshold: 0.3 })

  const addEvent = (event) => {
    setEvents([...events, { ...event, id: Date.now() }])
    setShowEventForm(false)
  }

  const deleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id))
  }

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now() }])
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header
        ref={headerRef}
        className="reveal-element sticky top-0 z-50 bg-white border-b border-slate-200 backdrop-blur-sm"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Calendario</h1>
              <p className="text-sm text-slate-600 mt-1">Organiza tu vida</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowEventForm(true)}
              className="px-6 py-2.5 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-sm"
            >
              + Evento
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        {/* Navigation Tabs */}
        <Navigation view={view} setView={setView} />

        {/* Carousel/Calendar Section */}
        <motion.div
          ref={calendarRef}
          className="reveal-element my-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
            <div className="aspect-video md:aspect-auto p-6 md:p-8">
              <Calendar
                view={view}
                events={events}
                onSelectDate={setSelectedDate}
                onDeleteEvent={deleteEvent}
                onAddEvent={() => setShowEventForm(true)}
              />
            </div>
          </div>
        </motion.div>

        {/* Tasks Section */}
        <motion.div
          ref={tasksSectionRef}
          className="reveal-element mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Tareas</h2>
            <TaskList
              tasks={tasks}
              onAddTask={addTask}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              selectedDate={selectedDate}
            />
          </div>
        </motion.div>
      </main>

      {/* Event Form Modal */}
      <AnimatePresence>
        {showEventForm && (
          <EventForm
            onClose={() => setShowEventForm(false)}
            onSubmit={addEvent}
            selectedDate={selectedDate}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
