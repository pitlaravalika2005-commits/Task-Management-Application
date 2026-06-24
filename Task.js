const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  priority: String,
  dueDate: String
});

module.exports = mongoose.model("Task", TaskSchema);