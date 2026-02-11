const db = require("../config/db");

exports.createTask = (data, callback) => {
  db.query("INSERT INTO maintenance_tasks SET ?", data, callback);
};

exports.getTasksByMachine = (machineId, callback) => {
  db.query("SELECT * FROM maintenance_tasks WHERE machine_id=?", [machineId], callback);
};

exports.getUpcomingTasks = (callback) => {
  db.query(
    "SELECT * FROM maintenance_tasks WHERE scheduled_date >= CURDATE() ORDER BY scheduled_date ASC",
    callback
  );
};

exports.updateTaskStatus = (id, status, callback) => {
  db.query("UPDATE maintenance_tasks SET status=? WHERE id=?", [status, id], callback);
};

exports.deleteTask = (id, callback) => {
  db.query("DELETE FROM maintenance_tasks WHERE id=?", [id], callback);
};

