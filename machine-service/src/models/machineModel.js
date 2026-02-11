const db = require("../config/db");

exports.getAllMachines = (callback) => {
  db.query("SELECT * FROM machines", callback);
};

exports.getMachineById = (id, callback) => {
  db.query("SELECT * FROM machines WHERE id=?", [id], callback);
};

exports.createMachine = (data, callback) => {
  db.query("INSERT INTO machines SET ?", data, callback);
};

exports.updateMachineStatus = (id, status, callback) => {
  db.query("UPDATE machines SET status=? WHERE id=?", [status, id], callback);
};

exports.deleteMachine = (id, callback) => {
  db.query("DELETE FROM machines WHERE id=?", [id], callback);
};

