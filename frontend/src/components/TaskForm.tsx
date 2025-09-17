import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export default function TaskForm({ onAdd }: { onAdd: (task: any) => void }) {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [tags, setTags] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({
      id: Date.now(),
      title,
      desc,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
    })
    setTitle("")
    setDesc("")
    setTags("")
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
      <Button type="submit" className="w-full">Add Task</Button>
    </form>
  )
}
