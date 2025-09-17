import { Router } from "express"
import Task from "../models/Task"

const router = Router()

// GET /tasks → fetch all
router.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 })
    res.json(tasks)
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch tasks" })
  }
})

// POST /task → create new
router.post("/task", async (req, res) => {
  try {
    const { title, desc, tags } = req.body
    const task = new Task({ title, desc, tags })
    await task.save()
    res.status(201).json(task)
  } catch (error) {
    res.status(400).json({ error: "Failed to create task" })
  }
})

// Update Task
router.put("/task/:id", async (req, res) => {
  try {
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update task" });
  }
});

// Delete Task
router.delete("/task/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete task" });
  }
});

export default router
