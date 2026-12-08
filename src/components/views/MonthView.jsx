import { motion } from 'framer-motion'

function MonthView({ currentDate, events, onSelectDate, onDeleteEvent }) {
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()

  // Create calendar grid
  const calendarDays = []

  // Previous month's days
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarDays.push({ date: daysInPrevMonth - i, month: month - 1, year, isCurrentMonth: false })
  }

  // Current month's days
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push({ date: i, month, year, isCurrentMonth: true })
  }

  // Next month's days
  const remainingDays = 42 - calendarDays.length
  for (let i = 1; i <= remainingDays; i++) {
    calendarDays.push({ date: i, month: month + 1, year, isCurrentMonth: false })
  }

  const getEventsForDate = (dateObj) => {
    return events.filter(event => {
      const eventDate = new Date(event.date)
      return (
        eventDate.getDate() === dateObj.date &&
        eventDate.getMonth() === dateObj.month &&
        eventDate.getFullYear() === dateObj.year
      )
    })
  }

  return (
    <div>
      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sab'].map(day => (
          <div key={day} className="text-center font-bold text-gray-700 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((dayObj, index) => {
          const dayEvents = getEventsForDate(dayObj)
          const isToday = dayObj.isCurrentMonth && new Date().toDateString() === new Date(dayObj.year, dayObj.month, dayObj.date).toDateString()

          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => dayObj.isCurrentMonth && onSelectDate(new Date(dayObj.year, dayObj.month, dayObj.date))}
              className={`min-h-24 p-2 rounded-lg cursor-pointer transition-all ${
                dayObj.isCurrentMonth
                  ? isToday
                    ? 'bg-blue-100 border-2 border-blue-500'
                    : 'bg-white hover:bg-gray-50 border border-gray-200'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              <div className={`font-bold mb-1 ${dayObj.isCurrentMonth ? 'text-gray-800' : 'text-gray-400'}`}>
                {dayObj.date}
              </div>
              <div className="space-y-1">
                {dayEvents.slice(0, 2).map(event => (
                  <motion.div
                    key={event.id}
                    whileHover={{ scale: 1.05 }}
                    onClick={(e) => {
                      e.stopPropagation()
                    }}
                    className={`${event.color} text-white text-xs p-1 rounded truncate flex items-center justify-between group`}
                  >
                    <span className="truncate">{event.title}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteEvent(event.id)
                      }}
                      className="opacity-0 group-hover:opacity-100 ml-1 text-xs"
                    >
                      ✕
                    </button>
                  </motion.div>
                ))}
                {dayEvents.length > 2 && (
                  <div className="text-xs text-gray-500 px-1">
                    +{dayEvents.length - 2} más
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default MonthView
