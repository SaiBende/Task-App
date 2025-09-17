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

export default router
