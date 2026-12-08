import { useEffect, useState } from 'react'
import { fromInputDate, isSameDay, toInputDate } from '../utils/date'

const CATEGORIES = ['Todos', 'Trabajo', 'Personal', 'Compras', 'Salud']

function TaskList({ tasks, selectedDate, onAddTask, onToggleTask, onDeleteTask }) {
  const [newTask, setNewTask] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [day, setDay] = useState(toInputDate(selectedDate))

  // La fecha del formulario sigue al día que eliges en el calendario.
  useEffect(() => setDay(toInputDate(selectedDate)), [selectedDate])

  const dayTasks = tasks.filter(task => isSameDay(task.date, selectedDate))
  const visibleTasks = dayTasks.filter(
    task => selectedCategory === 'Todos' || task.category === selectedCategory,
  )
  const done = dayTasks.filter(t => t.completed).length

  const handleAddTask = (e) => {
    e.preventDefault()
    if (!newTask.trim() || !day) return
    onAddTask({
      title: newTask.trim(),
      date: fromInputDate(day),
      category: selectedCategory === 'Todos' ? 'Personal' : selectedCategory,
      completed: false,
    })
    setNewTask('')
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleAddTask} className="space-y-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Nueva tarea…"
          aria-label="Nueva tarea"
          className="w-full border-0 border-b border-ola-noche/25 bg-transparent px-0 py-2 font-light placeholder:text-ola-noche/40 text-base focus:border-ola-noche focus:outline-none focus:ring-0"
        />
        <div className="flex gap-2">
          <input
            type="date"
            required
            value={day}
            onChange={(e) => setDay(e.target.value)}
            aria-label="Fecha de la tarea"
            className="min-w-0 flex-1 border-0 border-b border-ola-noche/25 bg-transparent px-0 py-2 font-light placeholder:text-ola-noche/40 text-base focus:border-ola-noche focus:outline-none focus:ring-0"
          />
          <button type="submit" className="px-2 font-medium text-ola-indigo underline-offset-4 active:underline">
            Añadir
          </button>
        </div>
      </form>

      <div className="flex gap-5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            aria-pressed={selectedCategory === cat}
            className={`whitespace-nowrap py-1 text-sm transition ${
              selectedCategory === cat ? 'font-medium underline underline-offset-4' : 'font-light opacity-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {visibleTasks.length > 0 ? (
        <ul className="space-y-2">
          {visibleTasks.map(task => (
            <li key={task.id} className="flex items-center gap-3 py-2">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
                aria-label={`Completar ${task.title}`}
                className="h-6 w-6 shrink-0 cursor-pointer accent-ola-indigo"
              />
              <div className="min-w-0 flex-1">
                <p className={`truncate ${task.completed ? 'text-slate-400 line-through' : ''}`}>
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
        <p className="py-4 text-center text-sm font-light opacity-50">Sin tareas para este día</p>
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
