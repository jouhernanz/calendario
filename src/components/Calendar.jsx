import { useState } from 'react'
import { motion } from 'framer-motion'
import MonthView from './views/MonthView'
import WeekView from './views/WeekView'
import DayView from './views/DayView'

function Calendar({ view, events, onSelectDate, onDeleteEvent, onAddEvent }) {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 9, 1))

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const monthYear = currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })

  return (
    <div>
      {/* Header with Navigation - with reveal animation */}
      <div className="reveal-element flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">{monthYear}</h2>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={goToPreviousMonth}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors hover:shadow-md"
          >
            ← Anterior
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={goToToday}
            className="px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 rounded-lg transition-colors hover:shadow-md"
          >
            Hoy
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={goToNextMonth}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors hover:shadow-md"
          >
            Siguiente →
          </motion.button>
        </div>
      </div>

      {/* Calendar View - with reveal animation */}
      <motion.div
        key={view}
        className="reveal-element"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {view === 'month' && (
          <MonthView
            currentDate={currentDate}
            events={events}
            onSelectDate={onSelectDate}
            onDeleteEvent={onDeleteEvent}
          />
        )}
        {view === 'week' && (
          <WeekView
            currentDate={currentDate}
            events={events}
            onSelectDate={onSelectDate}
            onDeleteEvent={onDeleteEvent}
          />
        )}
        {view === 'day' && (
          <DayView
            currentDate={currentDate}
            events={events}
            onSelectDate={onSelectDate}
            onDeleteEvent={onDeleteEvent}
          />
        )}
      </motion.div>
    </div>
  )
}

export default Calendar
