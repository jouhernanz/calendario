import { useState } from 'react'
import { motion } from 'framer-motion'

function TaskList({ tasks, onAddTask, onToggleTask, onDeleteTask, selectedDate }) {
  const [newTask, setNewTask] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  const selectedDateTasks = tasks.filter(task => {
    const taskDate = new Date(task.date)
    const sameDate = taskDate.toDateString() === selectedDate.toDateString()
    const sameCategory = selectedCategory === 'Todos' || task.category === selectedCategory
    return sameDate && sameCategory
  })

  const handleAddTask = (e) => {
    e.preventDefault()
    if (newTask.trim()) {
      onAddTask({
        title: newTask,
        date: selectedDate,
        category: selectedCategory === 'Todos' ? 'General' : selectedCategory,
        completed: false,
      })
      setNewTask('')
    }
  }

  const categories = ['Todos', 'Trabajo', 'Personal', 'Compras', 'Salud']

  return (
    <div className="space-y-5">
      {/* Add Task Form */}
      <form onSubmit={handleAddTask} className="space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Nueva tarea..."
            className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent bg-white text-sm"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="btn-primary px-4 py-2.5"
          >
            Añadir
          </motion.button>
        </div>
      </form>

      {/* Category Filter */}
      <div className="reveal-element flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="reveal-stagger space-y-2 max-h-96 overflow-y-auto">
        {selectedDateTasks.length > 0 ? (
          selectedDateTasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-all group"
            >
              <motion.input
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
                className="w-5 h-5 rounded cursor-pointer accent-slate-900"
              />
              <div className="flex-1">
                <p className={`font-medium text-sm ${task.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                  {task.title}
                </p>
                <p className="text-xs text-slate-500">{task.category}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onDeleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-600 transition-all"
              >
                ✕
              </motion.button>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-8 text-slate-500">
            <p className="text-sm">Sin tareas para esta fecha</p>
          </div>
        )}
      </div>

      {/* Stats */}
      {tasks.length > 0 && (
        <div className="reveal-element mt-4 p-3.5 bg-slate-100 rounded-lg border border-slate-200 text-xs text-slate-700">
          <p>
            ✓ {tasks.filter(t => t.completed).length} completadas · 
            ○ {tasks.filter(t => !t.completed).length} pendientes
          </p>
        </div>
      )}
    </div>
  )
}

export default TaskList
