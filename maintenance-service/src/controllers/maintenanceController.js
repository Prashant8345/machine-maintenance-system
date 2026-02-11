const model = require("../models/maintenanceModel");

exports.addTask = (req, res) => {
  model.createTask(req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task Scheduled", id: result.insertId });
  });
};

exports.tasksByMachine = (req, res) => {
  model.getTasksByMachine(req.params.machineId, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.upcomingTasks = (req, res) => {
  model.getUpcomingTasks((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.updateStatus = (req, res) => {
  model.updateTaskStatus(req.params.id, req.body.status, (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task Status Updated" });
  });
};

exports.removeTask = (req, res) => {
  model.deleteTask(req.params.id, (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task Deleted Successfully" });
  });
};

