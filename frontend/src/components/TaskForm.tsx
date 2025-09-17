import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { createTask, updateTask } from "../api"

type Task = {
  _id?: string; // MongoDB ID
  title: string
  desc: string
  tags: string[]
};

export default function TaskForm({
  editingTask,
  clearEditing,
  onAction, // callback to refresh TaskList
}: {
  editingTask: Task | null
  clearEditing: () => void
  onAction: () => void
}) {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [tags, setTags] = useState("")

  const DRAFT_KEY = "taskFormDraft";

  // Restore draft on mount or when editingTask changes
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDesc(editingTask.desc);
      setTags(editingTask.tags.join(", "));
    } else {
      const draft = localStorage.getItem(DRAFT_KEY);
      if (draft) {
        const data = JSON.parse(draft);
        setTitle(data.title || "");
        setDesc(data.desc || "");
        setTags(data.tags || "");
      }
    }
  }, [editingTask]);

  // Auto-save draft every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (!editingTask) {
        localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({ title, desc, tags })
        );
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [title, desc, tags, editingTask]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    const taskData = {
      title,
      desc,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
    }

    if (editingTask?._id) {
      await updateTask(editingTask._id, taskData);
    } else {
      await createTask(taskData);
      localStorage.removeItem(DRAFT_KEY); // clear draft after submit
    }

    // Clear form
    setTitle("")
    setDesc("")
    setTags("")
    clearEditing()
    onAction()
  };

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
  );
}
