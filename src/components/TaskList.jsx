import { useState } from 'react'
import { isSameDay } from '../utils/date'

const CATEGORIES = ['Todos', 'Trabajo', 'Personal', 'Compras', 'Salud']

function TaskList({ tasks, selectedDate, onAddTask, onToggleTask, onDeleteTask }) {
  const [newTask, setNewTask] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  const dayTasks = tasks.filter(task => isSameDay(task.date, selectedDate))
  const visibleTasks = dayTasks.filter(
    task => selectedCategory === 'Todos' || task.category === selectedCategory,
  )
  const done = dayTasks.filter(t => t.completed).length

  const handleAddTask = (e) => {
    e.preventDefault()
    if (!newTask.trim()) return
    onAddTask({
      title: newTask.trim(),
      date: selectedDate,
      category: selectedCategory === 'Todos' ? 'Personal' : selectedCategory,
      completed: false,
    })
    setNewTask('')
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleAddTask} className="flex gap-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Nueva tarea…"
          aria-label="Nueva tarea"
          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base focus:border-slate-900 focus:bg-white focus:outline-none"
        />
        <button type="submit" className="rounded-xl bg-slate-900 px-4 font-semibold text-white active:bg-slate-800">
          Añadir
        </button>
      </form>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            aria-pressed={selectedCategory === cat}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              selectedCategory === cat ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {visibleTasks.length > 0 ? (
        <ul className="space-y-2">
          {visibleTasks.map(task => (
            <li key={task.id} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
                aria-label={`Completar ${task.title}`}
                className="h-6 w-6 shrink-0 cursor-pointer accent-slate-900"
              />
              <div className="min-w-0 flex-1">
                <p className={`truncate font-medium ${task.completed ? 'text-slate-400 line-through' : ''}`}>
                  {task.title}
                </p>
                <p className="text-xs text-slate-500">{task.category}</p>
              </div>
              <button
                type="button"
                onClick={() => onDeleteTask(task.id)}
                aria-label={`Borrar ${task.title}`}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-slate-400 active:bg-slate-200"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-4 text-center text-sm text-slate-400">Sin tareas para este día</p>
      )}

      {dayTasks.length > 0 && (
        <p className="text-xs text-slate-500">
          {done} de {dayTasks.length} completadas
        </p>
      )}
    </div>
  )
}

export default TaskList
