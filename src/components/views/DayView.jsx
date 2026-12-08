import { motion } from 'framer-motion'

function DayView({ currentDate, events, onSelectDate, onDeleteEvent }) {
  const dayEvents = events.filter(event => {
    const eventDate = new Date(event.date)
    return eventDate.toDateString() === currentDate.toDateString()
  })

  const dayName = currentDate.toLocaleDateString('es-ES', { weekday: 'long' })
  const dateStr = currentDate.toLocaleDateString('es-ES', { month: 'long', day: 'numeric', year: 'numeric' })

  const hours = Array.from({ length: 24 }, (_, i) => i)

  return (
    <div>
      {/* Day Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 p-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg text-center"
      >
        <h2 className="text-3xl font-bold">{dayName}</h2>
        <p className="text-xl opacity-90">{dateStr}</p>
      </motion.div>

      {/* Timeline */}
      <div className="space-y-1">
        {hours.map(hour => {
          const hourEvents = dayEvents.filter(e => new Date(e.date).getHours() === hour)
          const timeStr = `${hour}:00`

          return (
            <motion.div
              key={hour}
              whileHover={{ x: 5 }}
              className="flex gap-4"
            >
              {/* Time */}
              <div className="w-20 font-semibold text-gray-600 text-sm py-2">
                {timeStr}
              </div>

              {/* Events for this hour */}
              <div className="flex-1">
                {hourEvents.length > 0 ? (
                  hourEvents.map(event => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`${event.color} text-white p-3 rounded-lg mb-2 shadow-lg flex items-center justify-between group`}
                    >
                      <div>
                        <div className="font-bold">{event.title}</div>
                        <div className="text-sm opacity-90">{event.category}</div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={() => onDeleteEvent(event.id)}
                        className="opacity-0 group-hover:opacity-100 text-white bg-black bg-opacity-30 rounded-full w-6 h-6 flex items-center justify-center"
                      >
                        ✕
                      </motion.button>
                    </motion.div>
                  ))
                ) : (
                  <div className="h-12 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300"></div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default DayView
