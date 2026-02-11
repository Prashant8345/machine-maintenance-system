require("dotenv").config();
const express = require("express");
const cors = require("cors");

const routes = require("./routes/maintenanceRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/maintenance", routes);

app.listen(process.env.PORT, () => {
  console.log(`Maintenance Service running on port ${process.env.PORT}`);
});
