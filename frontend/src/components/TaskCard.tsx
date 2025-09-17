import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type Task = {
  id: number
  title: string
  desc: string
  tags: string[]
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
}: {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: number) => void
}) {
  return (
    <Card className="w-full max-w-sm shadow-md rounded-2xl border border-gray-200 flex flex-col justify-between">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{task.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 mb-3">{task.desc}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {task.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-700"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onEdit(task)}
          >
            Edit
          </Button>
          <Button
            variant="destructive"
            className="flex-1"
            onClick={() => {
              if (window.confirm("Are you sure you want to delete this task?")) {
                onDelete(task.id)
              }
            }}
          >
            Delete
          </Button>
        </div>

      </CardContent>
    </Card>
  )
}
