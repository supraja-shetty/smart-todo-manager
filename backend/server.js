const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
const PORT = 5000;
const DB_FILE = "./db.json";

app.use(cors());
app.use(express.json());

function readDB() {
  const data = fs.readFileSync(DB_FILE);
  return JSON.parse(data);
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// GET all tasks
app.get("/tasks", (req, res) => {
  const tasks = readDB();
  res.json(tasks);
});

// POST add task
app.post("/tasks", (req, res) => {
  const tasks = readDB();
  const newTask = {
    id: Date.now(),
    ...req.body,
    status: "Pending"
  };
  tasks.push(newTask);
  writeDB(tasks);
  res.json(newTask);
});

// PUT toggle status
app.put("/tasks/:id", (req, res) => {
  const tasks = readDB();
  const id = parseInt(req.params.id);

  const task = tasks.find(t => t.id === id);
  if (task) {
    task.status = task.status === "Pending" ? "Completed" : "Pending";
    writeDB(tasks);
    res.json(task);
  } else {
    res.status(404).json({ message: "Task not found" });
  }
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  let tasks = readDB();
  const id = parseInt(req.params.id);

  tasks = tasks.filter(t => t.id !== id);
  writeDB(tasks);

  res.json({ message: "Deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});