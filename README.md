📌 Machine Maintenance Scheduler (Microservices)

A microservices-based Machine Maintenance Scheduler web application built using Node.js, Express.js, React.js, and MySQL.
This system helps industries manage machine maintenance by allowing users to add/remove machines, schedule maintenance tasks, update task status, and track maintenance through a dashboard with task counts.

🚀 Features
✅ Machine Management

Add new machines

Remove machines

Update machine status (ACTIVE / INACTIVE / UNDER_MAINTENANCE)

View machine list

✅ Maintenance Scheduling

Schedule maintenance tasks for machines

View upcoming maintenance tasks

Update maintenance task status (PENDING / COMPLETED / OVERDUE)

Delete maintenance tasks

✅ Dashboard

Total Machines Count

Total Tasks Count

Pending Tasks Count

Overdue Tasks Count

Completed Tasks Count

✅ Extra Automation

Scheduler service automatically marks tasks as OVERDUE if scheduled date is passed.

🏗️ Architecture (Microservices)

This project follows a microservices architecture with independent services:

Service	Port	Responsibility
Machine Service	5001	Manage machines CRUD operations
Maintenance Service	5002	Manage maintenance tasks CRUD
Scheduler Service	5003	Automatically update overdue tasks
Notification Service	5004	Email notifications (optional)
Frontend (React)	3000	UI dashboard and management portal
🛠 Tech Stack
Frontend

React.js

React Router DOM

Axios

Modern CSS UI

Backend

Node.js

Express.js

REST APIs

Microservices

Database

MySQL

⚙️ Prerequisites

Install the following in your system (WSL Ubuntu recommended):

Node.js (v18+ or v20+)

npm

MySQL Server

Git

🗄️ Database Setup (MySQL)

Start MySQL:

sudo service mysql start


Login:

mysql -u root -p


Create database:

CREATE DATABASE maintenance_db;
USE maintenance_db;


Create tables:

CREATE TABLE machines (
    id INT AUTO_INCREMENT PRIMARY KEY,
    machine_name VARCHAR(100) NOT NULL,
    machine_type VARCHAR(50),
    location VARCHAR(100),
    status ENUM('ACTIVE','INACTIVE','UNDER_MAINTENANCE') DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE maintenance_tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    machine_id INT NOT NULL,
    task_name VARCHAR(100) NOT NULL,
    description TEXT,
    scheduled_date DATE NOT NULL,
    status ENUM('PENDING','COMPLETED','OVERDUE') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE
);

CREATE TABLE maintenance_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    performed_by VARCHAR(100),
    performed_date DATE,
    remarks TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES maintenance_tasks(id) ON DELETE CASCADE
);


Insert sample data:

INSERT INTO machines(machine_name, machine_type, location, status)
VALUES
('CNC Machine 1','CNC','Plant A','ACTIVE'),
('Lathe Machine 2','LATHE','Plant B','ACTIVE'),
('Drill Machine 3','DRILL','Plant A','UNDER_MAINTENANCE');

INSERT INTO maintenance_tasks(machine_id, task_name, description, scheduled_date, status)
VALUES
(1,'Oil Change','Change lubrication oil','2026-02-15','PENDING'),
(2,'Motor Check','Check motor condition','2026-02-12','PENDING'),
(3,'Sensor Calibration','Calibrate sensors','2026-02-10','COMPLETED');


Exit:

EXIT;

🔑 Environment Variables

Each microservice has its own .env file.

Example .env:

PORT=5001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root123
DB_NAME=maintenance_db

▶️ How to Run the Project

Open 5 terminals in WSL.

✅ Terminal 0 (Start MySQL)
sudo service mysql start

✅ Terminal 1 (Machine Service)
cd ~/machine-maintenance-system/machine-service
npm install
npm run dev


Runs on:
👉 http://localhost:5001

✅ Terminal 2 (Maintenance Service)
cd ~/machine-maintenance-system/maintenance-service
npm install
npm run dev


Runs on:
👉 http://localhost:5002

✅ Terminal 3 (Scheduler Service)
cd ~/machine-maintenance-system/scheduler-service
npm install
node src/index.js


Runs on:
👉 http://localhost:5003

✅ Terminal 4 (Notification Service - Optional)
cd ~/machine-maintenance-system/notification-service
npm install
npm run dev


Runs on:
👉 http://localhost:5004

✅ Terminal 5 (Frontend React)
cd ~/machine-maintenance-system/frontend
npm install
npm start


Runs on:
👉 http://localhost:3000

🌐 Frontend Pages
Page	Route
Dashboard	/
Machines	/machines
Maintenance	/maintenance
🔥 API Endpoints
Machine Service (Port 5001)

GET /api/machines → Get all machines

POST /api/machines → Add machine

PUT /api/machines/:id/status → Update machine status

DELETE /api/machines/:id → Delete machine

Maintenance Service (Port 5002)

POST /api/maintenance/task → Schedule task

GET /api/maintenance/upcoming → Upcoming tasks

GET /api/maintenance/machine/:machineId → Tasks by machine

PUT /api/maintenance/task/:id/status → Update task status

DELETE /api/maintenance/task/:id → Delete task

🧪 Testing APIs using curl

Get machines:

curl http://localhost:5001/api/machines


Get upcoming tasks:

curl http://localhost:5002/api/maintenance/upcoming


Add machine:

curl -X POST http://localhost:5001/api/machines \
-H "Content-Type: application/json" \
-d '{"machine_name":"Press Machine","machine_type":"PRESS","location":"Plant C","status":"ACTIVE"}'


Schedule task:

curl -X POST http://localhost:5002/api/maintenance/task \
-H "Content-Type: application/json" \
-d '{"machine_id":1,"task_name":"Inspection","description":"Check motor","scheduled_date":"2026-02-20","status":"PENDING"}'

📌 Future Enhancements

User authentication (Admin/Operator roles)

Export reports (CSV/PDF)

Maintenance history records page

Notifications for upcoming and overdue tasks

Machine performance analytics dashboard

👨‍💻 Developed By

Prashant Waggi
Microservices Project using Node.js + MySQL + React
