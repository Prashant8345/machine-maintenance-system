require("dotenv").config();
const express = require("express");
const cors = require("cors");

const machineRoutes = require("./routes/machineRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/machines", machineRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Machine Service running on port ${process.env.PORT}`);
});
