import { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
import TaskCard from "./TaskCard";
import { Button } from "@/components/ui/button";
import { getTasks} from "../api"; // Axios API

type Task = {
  _id: string
  title: string
  desc: string
  tags: string[]
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [filterTag, setFilterTag] = useState<string>("All")
  // Fetch tasks from backend
  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Collect unique tags
  const allTags = Array.from(new Set(tasks.flatMap((t) => t.tags)))

  // Filtered tasks
  const filteredTasks =
    filterTag === "All" ? tasks : tasks.filter((t) => t.tags.includes(filterTag))

  return (
    <div className="p-6 flex flex-col items-center gap-8">
      {/* Task Form */}
      <TaskForm
        editingTask={editingTask}
        clearEditing={() => setEditingTask(null)}
        onAction={fetchTasks} // refresh after add/update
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
            key={task._id}
            task={task}
            onAction={fetchTasks} // refresh list after edit/delete
          />
        ))}
      </div>
    </div>
  );
}
