require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) console.log("DB Connection Failed:", err);
  else console.log("Notification Service DB Connected");
});

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

app.post("/api/notify/overdue", (req, res) => {
  const email = req.body.to;

  db.query("SELECT * FROM maintenance_tasks WHERE status='OVERDUE'", (err, tasks) => {
    if (err) return res.status(500).json(err);

    let msg = "Overdue Maintenance Tasks:\n\n";

    tasks.forEach((t) => {
      msg += `Task: ${t.task_name} | Machine ID: ${t.machine_id} | Date: ${t.scheduled_date}\n`;
    });

    if (tasks.length === 0) msg = "No overdue tasks found.";

    transporter.sendMail(
      {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Overdue Maintenance Tasks Alert",
        text: msg
      },
      (error, info) => {
        if (error) return res.status(500).json(error);
        res.json({ message: "Mail Sent Successfully", info });
      }
    );
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Notification Service running on port ${process.env.PORT}`);
});
