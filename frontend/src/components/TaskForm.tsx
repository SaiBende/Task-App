import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

type Task = {
  id: number
  title: string
  desc: string
  tags: string[]
}

export default function TaskForm({
  onAdd,
  onUpdate,
  editingTask,
  clearEditing,
}: {
  onAdd: (task: Task) => void
  onUpdate: (task: Task) => void
  editingTask: Task | null
  clearEditing: () => void
}) {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [tags, setTags] = useState("")

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setDesc(editingTask.desc)
      setTags(editingTask.tags.join(", "))
    }
  }, [editingTask])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    const task: Task = {
      id: editingTask ? editingTask.id : Date.now(),
      title,
      desc,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
    }

    if (editingTask) {
      onUpdate(task)
    } else {
      onAdd(task)
    }

    setTitle("")
    setDesc("")
    setTags("")
    clearEditing()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md p-4 border rounded-2xl shadow-sm space-y-3 bg-white"
    >
      <Input
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Textarea
        placeholder="Task Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <Input
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />
      <div className="flex gap-2">
        <Button type="submit" className="flex-1">
          {editingTask ? "Update Task" : "Add Task"}
        </Button>
        {editingTask && (
          <Button
            type="button"
            variant="outline"
            onClick={clearEditing}
            className="flex-1"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}
