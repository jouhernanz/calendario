import { motion } from 'framer-motion'

function WeekView({ currentDate, events, onSelectDate, onDeleteEvent }) {
  // Get start of week (Sunday)
  const startOfWeek = new Date(currentDate)
  const day = currentDate.getDay()
  startOfWeek.setDate(currentDate.getDate() - day)

  // Generate 7 days
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(startOfWeek)
    date.setDate(startOfWeek.getDate() + i)
    return date
  })

  const getEventsForDate = (date) => {
    return events.filter(event => {
      const eventDate = new Date(event.date)
      return eventDate.toDateString() === date.toDateString()
    })
  }

  const hours = Array.from({ length: 24 }, (_, i) => i)

  return (
    <div className="overflow-x-auto">
      <div className="grid grid-cols-8 gap-1 min-w-max">
        {/* Time column */}
        <div className="w-16">
          <div className="h-16 bg-gray-100 rounded-lg"></div>
          {hours.map(hour => (
            <div key={hour} className="h-20 border-t border-gray-200 p-1 text-xs font-semibold text-gray-600">
              {hour}:00
            </div>
          ))}
        </div>

        {/* Days columns */}
        {weekDays.map((date, dayIndex) => {
          const dayEvents = getEventsForDate(date)
          const isToday = date.toDateString() === new Date().toDateString()

          return (
            <motion.div
              key={dayIndex}
              whileHover={{ scale: 1.02 }}
              className="flex-1 min-w-32"
            >
              {/* Day header */}
              <motion.div
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectDate(date)}
                className={`h-16 p-2 rounded-lg cursor-pointer font-bold text-center transition-all ${
                  isToday
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                <div className="text-sm">{date.toLocaleDateString('es-ES', { weekday: 'short' })}</div>
                <div className="text-lg">{date.getDate()}</div>
              </motion.div>

              {/* Hours slots */}
              {hours.map(hour => (
                <div
                  key={hour}
                  className="h-20 border-t border-gray-200 bg-white hover:bg-gray-50 p-1 transition-colors"
                >
                  {dayEvents.map(event => {
                    const eventHour = new Date(event.date).getHours()
                    if (eventHour === hour) {
                      return (
                        <motion.div
                          key={event.id}
                          whileHover={{ scale: 1.05 }}
                          onClick={(e) => e.stopPropagation()}
                          className={`${event.color} text-white text-xs p-1 rounded truncate flex items-center justify-between group`}
                        >
                          <span className="truncate text-xs">{event.title}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              onDeleteEvent(event.id)
                            }}
                            className="opacity-0 group-hover:opacity-100 ml-1"
                          >
                            ✕
                          </button>
                        </motion.div>
                      )
                    }
                    return null
                  })}
                </div>
              ))}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default WeekView
