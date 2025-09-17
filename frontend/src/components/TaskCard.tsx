import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import { updateTask, deleteTask } from "../api"; // Axios API functions
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"



type Task = {
  _id: string; // MongoDB ID
  title: string
  desc: string
  tags: string[]
}

export default function TaskCard({
  task,
  onAction, // callback to refresh parent
}: {
  task: Task;
  onAction: () => void;
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [desc, setDesc] = useState(task.desc)
  const [tags, setTags] = useState(task.tags.join(", "))

  const handleUpdate = async () => {
    await updateTask(task._id, {
      title,
      desc,
      tags: tags.split(",").map((t) => t.trim()),
    });
    setIsEditing(false);
    onAction(); // refresh parent
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await deleteTask(task._id);
      onAction();
    }
  };

  return (
    <Card className="w-full max-w-sm shadow-md rounded-2xl border border-gray-200 flex flex-col justify-between">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          {isEditing ? (
           <Input
              value={title}
              placeholder="Task Title"
              onChange={(e) => setTitle(e.target.value)}
            />
          ) : (
            task.title
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <>
            <Textarea
              value={desc}
              placeholder="Task Description"
              onChange={(e) => setDesc(e.target.value)}
            />
            <Input
              className="w-full border rounded p-1 mb-2"
              value={tags}
              placeholder="Tags (comma separated)"
              onChange={(e) => setTags(e.target.value)}
            />
            <div className="flex gap-2">
              <Button onClick={handleUpdate} className="flex-1">
                Save
              </Button>
              <Button onClick={() => setIsEditing(false)} variant="outline" className="flex-1">
                Cancel
              </Button>
            </div>
          </>
        ) : (
          <>
            <p className="text-gray-600 mb-3">{desc}</p>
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
              <Button variant="outline" className="flex-1" onClick={() => setIsEditing(true)}>
                Edit
              </Button>
              <Button variant="destructive" className="flex-1" onClick={handleDelete}>
                Delete
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
