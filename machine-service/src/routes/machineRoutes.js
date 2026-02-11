const express = require("express");
const router = express.Router();
const controller = require("../controllers/machineController");

router.get("/", controller.getMachines);
router.get("/:id", controller.getMachine);
router.post("/", controller.addMachine);
router.put("/:id/status", controller.updateStatus);
router.delete("/:id", controller.removeMachine);

module.exports = router;

