import axios from "axios";


const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Create new task
export const createTask = async (task) => {
  const res = await API.post("/task", task);
  return res.data;
};

// Get all tasks
export const getTasks = async () => {
  const res = await API.get("/tasks");
  return res.data;
};

export const updateTask = async (id, task) => {
  const res = await API.put(`/task/${id}`, task);
  return res.data;
};

export const deleteTask = async (id) => {
  const res = await API.delete(`/task/${id}`);
  return res.data;
};