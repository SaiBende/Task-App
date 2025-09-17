import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Task = {
  id: number
  title: string
  desc: string
  tags: string[]
}

export default function TaskCard({ task }: { task: Task }) {
  return (
    <Card className="w-full max-w-sm shadow-md rounded-2xl border border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{task.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 mb-3">{task.desc}</p>
        <div className="flex flex-wrap gap-2">
          {task.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
