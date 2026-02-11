const express = require("express");
const router = express.Router();
const controller = require("../controllers/maintenanceController");

router.post("/task", controller.addTask);
router.get("/machine/:machineId", controller.tasksByMachine);
router.get("/upcoming", controller.upcomingTasks);

router.put("/task/:id/status", controller.updateStatus);
router.delete("/task/:id", controller.removeTask);

module.exports = router;

