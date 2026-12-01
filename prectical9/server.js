const express = require('express');
const app = express();

app.use(express.json());

let tasks=[];
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

app.post('/tasks', (req, res) => {
    const newTask = req.body;

    tasks.push(newTask);

    res.status(201).json(newTask);
});

app.put('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const task = tasks.find(item => item && item.id === id);
    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    Object.assign(task, req.body);

    res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    tasks.splice(taskIndex, 1);

    res.json({ message: "Task deleted successfully" });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});