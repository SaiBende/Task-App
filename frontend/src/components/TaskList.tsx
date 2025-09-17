import { useState } from "react"
import TaskForm from "./TaskForm"
import TaskCard from "./TaskCard"
import { Button } from "@/components/ui/button"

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
  const [filterTag, setFilterTag] = useState<string>("All")

  const addTask = (task: Task) => setTasks([...tasks, task])
  const updateTask = (updated: Task) => setTasks(tasks.map((t) => (t.id === updated.id ? updated : t)))
  const deleteTask = (id: number) => setTasks(tasks.filter((t) => t.id !== id))

  // collect all unique tags
  const allTags = Array.from(new Set(tasks.flatMap((t) => t.tags)))

  // filter tasks
  const filteredTasks =
    filterTag === "All" ? tasks : tasks.filter((t) => t.tags.includes(filterTag))

  return (
    <div className="p-6 flex flex-col items-center gap-8">
      <TaskForm
        onAdd={addTask}
        onUpdate={updateTask}
        editingTask={editingTask}
        clearEditing={() => setEditingTask(null)}
      />

      {/* Tag Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={filterTag === "All" ? "default" : "outline"}
          onClick={() => setFilterTag("All")}
        >
          All
        </Button>
        {allTags.map((tag) => (
          <Button
            key={tag}
            variant={filterTag === tag ? "default" : "outline"}
            onClick={() => setFilterTag(tag)}
          >
            {tag}
          </Button>
        ))}
      </div>

      {/* Task Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {filteredTasks.map((task) => (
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
