# Listify 🗂️

A full-stack **MERN** application for managing agents, uploading CSV/XLSX lists, and distributing records evenly among agents.  
Built with **MongoDB, Express.js, React (Vite), Node.js, Tailwind CSS, and Cloudinary**.

---

## 🚀 Features

### Admin
- Register / Login
- Manage agents (CRUD)
- Upload CSV/XLS/XLSX files
- Distribute uploaded list items evenly across 5 agents
- View distributed items by agent or by upload

### Agents
- Register / Login
- View assigned items from uploads

### Shared
- JWT authentication with role-based access
- Responsive, user-friendly UI built with Tailwind CSS
- File uploads stored in **Cloudinary**
- CSV/XLSX parsing and validation

---

## 📂 Project Structure

listify/
├─ backend/ # Express + MongoDB API
│ ├─ src/
│ │ ├─ controllers/ # route logic
│ │ ├─ models/ # Mongoose schemas
│ │ ├─ routes/ # Express routes
│ │ ├─ middlewares/ # auth, error handling
│ │ ├─ utils/ # cloudinary, csv/xlsx parser
│ │ └─ scripts/ # seeding script
│ ├─ public/temp/ # temp upload folder (gitignored)
│ └─ .env.example # environment variables
│
└─ frontend/ # React + Vite + Tailwind
├─ src/
│ ├─ pages/ # Auth, Admin, Agent
│ ├─ components/ # Navbar, ProtectedRoute, FileInput
│ ├─ contexts/ # AuthContext
│ └─ api/ # axios API wrapper
└─ public/sample.csv

yaml
Copy code

---

## ⚙️ Setup

### 1. Clone the repo
```bash
git clone https://github.com/your-username/listify.git
cd listify
2. Backend setup
bash
Copy code
cd backend
npm install
cp .env.example .env
# Fill in values for MongoDB, JWT secret, Cloudinary keys
Seed admin + agents:

bash
Copy code
npm run seed
Run backend:

bash
Copy code
npm run dev
API runs on http://localhost:8000.

3. Frontend setup
bash
Copy code
cd ../frontend
npm install
cp .env.example .env
# Example: VITE_API_BASE=http://localhost:8000
Run frontend:

bash
Copy code
npm run dev
Frontend runs on http://localhost:3000.

🔑 Default Seeded Users
Admin

Email: admin@example.com

Password: Admin@123

Agents

agent1@example.com → password: Agent@123

agent2@example.com → password: Agent@123

… up to agent5

🛠️ Tech Stack
Backend: Node.js, Express.js, MongoDB, Mongoose, Multer, Cloudinary, JWT, bcrypt

Frontend: React (Vite), Tailwind CSS, React Router, Axios

Tools: Postman collection provided, dotenv for config

📦 API Documentation
A Postman collection (postman_collection.json) is included to test all endpoints:

Auth: /api/v1/auth/*

Agents: /api/v1/agents/* (admin only)

Uploads: /api/v1/uploads (admin only)

Lists: /api/v1/lists/* (admin + agents)

📹 Deliverables
Source code (backend + frontend)

.env.example for configuration

README (this file)

Postman collection

Video demo (to be recorded separately and uploaded to Google Drive)

🙌 Author
Developed as a MERN stack machine test project: Listify

yaml
Copy code

---

👉 Do you also want me to prepare a **single root README** (with both backend + frontend setup combined) or keep **separate READMEs** inside `/backend` and `/frontend` folders?