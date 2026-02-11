require("dotenv").config();
const express = require("express");
const cron = require("node-cron");
const mysql = require("mysql2");

const app = express();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) console.log("DB Connection Failed:", err);
  else console.log("Scheduler Service DB Connected");
});

cron.schedule("*/30 * * * * *", () => {
  const query = `
    UPDATE maintenance_tasks
    SET status='OVERDUE'
    WHERE scheduled_date < CURDATE() AND status='PENDING'
  `;

  db.query(query, (err, result) => {
    if (err) console.log("Scheduler Error:", err);
    else console.log("Overdue Updated:", result.affectedRows);
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Scheduler Service running on port ${process.env.PORT}`);
});
