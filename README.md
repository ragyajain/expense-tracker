# 💰 Expense Tracker

A full-stack expense tracking application to log, categorize, and manage daily spending — with monthly budgeting, category breakdowns, and real-time low-balance alerts.

## ✨ Features

- **Add, edit, and delete expenses** — full CRUD with amount, category, and timestamp
- **Category breakdown** — visual split across Food, Travel, and Shopping
- **Monthly budget tracking** — progress bar with low-balance and over-budget alerts
- **Filter expenses** by category
- **Dark mode** support
- **Persistent storage** via MongoDB — data survives refreshes and restarts

## 🛠 Tech Stack

| Layer     | Technology                               |
|-----------|------------------------------------------|
| Frontend  | React (Vite), Tailwind CSS, Lucide Icons |
| Backend   | Node.js, Express                         |
| Database  | MongoDB (Mongoose)                       |

## 📁 Project Structure

expense-app/

├── frontend/     # React app (UI)

└── backend/      # Express API + MongoDB models

## 🚀 Getting Started

### Live link
https://expense-tracker-sigma-sandy-44.vercel.app/

### 1. Clone the repository
git clone https://github.com/ragyajain/expense-tracker.git
cd expense-app

### 2. Backend setup
cd backend
npm install

Create a `.env` file inside `backend/` with:
MONGO_URI=your_mongodb_connection_string

Start the server:
npm run start
Backend runs on `http://localhost:5000`

### 3. Frontend setup
Open a new terminal:
cd frontend
npm install
npm run dev
Frontend runs on `http://localhost:5173`

## 🔌 API Endpoints

| Method | Endpoint                   | Description                      |
|--------|----------------------------|----------------------------------|
| GET    | `/api/expenses`            | Fetch all expenses               |
| POST   | `/api/expenses`            | Add a new expense                |
| PUT    | `/api/expenses/:id`        | Update an expense                |
| DELETE | `/api/expenses/:id`        | Delete an expense                |
| GET    | `/api/budget/:month/:year` | Get budget for a given month     |
| POST   | `/api/budget`              | Set or update the monthly budget |

## 📸 Screenshots

![expense-tracker](image.png)

## 📌 Roadmap

- [ ] User authentication (login/signup)
- [ ] Search expenses
- [ ] Export data (CSV/PDF)
- [ ] Category-wise charts

Built as a learning project to understand full-stack development — React, REST APIs, and MongoDB integration.
