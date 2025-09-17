import { useState } from "react"
import TaskForm from "./TaskForm"
import TaskCard from "./TaskCard"

export default function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React", desc: "Practice components & state", tags: ["React", "Frontend"] },
    { id: 2, title: "API Design", desc: "Work on Express API", tags: ["Node", "Backend"] },
  ])

  const addTask = (task: any) => {
    setTasks([...tasks, task])
  }

  return (
    <div className="p-6 flex flex-col items-center gap-8">
      <TaskForm onAdd={addTask} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}
