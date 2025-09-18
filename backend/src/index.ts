import express from "express"
import cors from "cors"
import connectDB from "./db"
import taskRoutes from "./routes/taskRoutes"
import formRoutes from "./routes/formRoutes"

const app = express()
const PORT = 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api", taskRoutes)
app.use("/forms",formRoutes)

// Connect DB & start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
  })
})
