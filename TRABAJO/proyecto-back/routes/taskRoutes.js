const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// Obtener todas
router.get('/', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Crear
router.post('/', async (req, res) => {
  const newTask = new Task(req.body);
  await newTask.save();
  res.json(newTask);
});

// Borrar
router.delete('/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Tarea eliminada" });
});

module.exports = router;