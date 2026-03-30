const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'El título es obligatorio'] 
  },
  completed: { 
    type: Boolean, 
    default: false 
  }
}, { timestamps: true }); // Esto añade fecha de creación automática

module.exports = mongoose.model('Task', TaskSchema);