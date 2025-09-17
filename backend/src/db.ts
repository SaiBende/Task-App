import mongoose from "mongoose"


const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://saibende:1234@cluster0.a1gjdfl.mongodb.net/taskdb")
    console.log("✅ MongoDB Connected")
  } catch (error) {
    console.error("❌ MongoDB connection error:", error)
    process.exit(1)
  }
}

export default connectDB
