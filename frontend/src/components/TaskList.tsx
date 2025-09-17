import { useState } from "react"
import TaskForm from "./TaskForm"
import TaskCard from "./TaskCard"

type Task = {
  id: number
  title: string
  desc: string
  tags: string[]
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Learn React", desc: "Practice components & state", tags: ["React", "Frontend"] },
    { id: 2, title: "API Design", desc: "Work on Express API", tags: ["Node", "Backend"] },
  ])

  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const addTask = (task: Task) => setTasks([...tasks, task])

  const updateTask = (updated: Task) => {
    setTasks(tasks.map((t) => (t.id === updated.id ? updated : t)))
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  return (
    <div className="p-6 flex flex-col items-center gap-8">
      <TaskForm
        onAdd={addTask}
        onUpdate={updateTask}
        editingTask={editingTask}
        clearEditing={() => setEditingTask(null)}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={(t) => setEditingTask(t)}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </div>
  )
}
