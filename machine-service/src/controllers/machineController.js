const machineModel = require("../models/machineModel");

exports.getMachines = (req, res) => {
  machineModel.getAllMachines((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.getMachine = (req, res) => {
  machineModel.getMachineById(req.params.id, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
};

exports.addMachine = (req, res) => {
  machineModel.createMachine(req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Machine Added", id: result.insertId });
  });
};

exports.updateStatus = (req, res) => {
  machineModel.updateMachineStatus(req.params.id, req.body.status, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Machine Status Updated" });
  });
};

exports.removeMachine = (req, res) => {
  machineModel.deleteMachine(req.params.id, (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Machine not found" });
    }

    res.json({ message: "Machine Deleted Successfully" });
  });
};

