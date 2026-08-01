# 💰 Expense Tracker

A full-stack expense tracking application to log, categorize, and manage daily spending — with user authentication, monthly budgeting, category breakdowns, and real-time low-balance alerts.

## ✨ Features

- **User authentication** — secure signup/login with JWT, passwords hashed with bcrypt
- **Add, edit, and delete expenses** — full CRUD with amount, category, and timestamp, scoped per user
- **Category breakdown** — visual split across Food, Travel, and Shopping
- **Monthly budget tracking** — progress bar with low-balance and over-budget alerts, scoped per user
- **Filter expenses** by category
- **Dark mode** support
- **Persistent storage** via MongoDB — data survives refreshes and restarts

## 🛠 Tech Stack

| Layer     | Technology                               |
|-----------|-------------------------------------------|
| Frontend  | React (Vite), Tailwind CSS, Lucide Icons |
| Backend   | Node.js, Express, JWT, bcrypt            |
| Database  | MongoDB (Mongoose)                       |

## 📁 Project Structure

expense-app/

├── frontend/     # React app (UI)

└── backend/      # Express API + MongoDB models + Auth

## 🚀 Getting Started

### Live Links
- **Frontend:** https://expense-tracker-sigma-sandy-44.vercel.app/
- **Backend:** https://expense-tracker-backend-dh28.onrender.com

### 1. Clone the repository
git clone https://github.com/ragyajain/expense-tracker.git
cd expense-app

### 2. Backend setup
cd backend
npm install

Create a `.env` file inside `backend/` with:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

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

| Method | Endpoint                    | Description                          | Auth Required  |
|--------|-----------------------------|--------------------------------------|----------------|
| POST   | `/api/signup`               | Create a new user account            | No             |
| POST   | `/api/login`                | Login and receive a JWT token        | No             |
| GET    | `/api/expenses`             | Fetch all expenses for logged-in user| Yes            |
| POST   | `/api/expenses`             | Add a new expense                    | Yes            |
| PUT    | `/api/expenses/:id`         | Update an expense                    | Yes            |
| DELETE | `/api/expenses/:id`         | Delete an expense                    | Yes            |
| GET    | `/api/budget/:month/:year`  | Get budget for a given month         | Yes            |
| POST   | `/api/budget`               | Set or update the monthly budget     | Yes            |

## 📸 Screenshots

![expense-tracker](image.png)

## 📌 Roadmap

- [ ] Search expenses
- [ ] Export data (CSV/PDF)
- [ ] Category-wise charts

Built as a learning project to understand full-stack development — React, REST APIs, MongoDB, and JWT-based authentication.
