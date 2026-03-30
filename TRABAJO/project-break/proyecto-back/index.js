const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Task = require('./models/Task');

dotenv.config();
const app = express();

// 1. Conectar a la base de datos
connectDB();

// 2. Middlewares
app.use(cors()); // Para que React pueda conectar
app.use(express.json()); // Para leer los JSON que envíes

// 3. RUTAS (EL CRUD)

// GET: Ver todas las tareas
app.get('/api/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// POST: Crear una tarea (Lo que enviamos desde React)
app.post('/api/tasks', async (req, res) => {
  try {
    const newTask = new Task(req.body);
    await newTask.save();
    res.status(201).json(newTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: Borrar una tarea
app.delete('/api/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Tarea borrada' });
});

// 4. Encender servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));