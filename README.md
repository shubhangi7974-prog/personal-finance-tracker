# 💰 FinTrack — Personal Finance & Expense Tracker

A full-stack, production-ready personal finance and expense tracking web application built with the **MERN stack** (MongoDB, Express, React, Node.js). Track your income and expenses, visualize spending patterns with interactive charts, generate reports, and export your data — all wrapped in a modern glassmorphism UI.

![Tech](https://img.shields.io/badge/React-18.3-61DAFB?logo=react) ![Tech](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js) ![Tech](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb) ![Tech](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?logo=tailwindcss) ![Tech](https://img.shields.io/badge/JWT-Auth-000000?logo=jsonwebtokens)

---

## ✨ Features

### 🔐 Authentication
- User registration & login with **JWT authentication**
- Passwords hashed with **bcrypt**
- Protected routes on both frontend (React Router guards) and backend (Express middleware)
- Persistent sessions via localStorage + auto-logout on token expiry

### 📊 Dashboard
- Total balance, total income, total expense, and current month summary
- Recent transactions feed
- **Expense Distribution Pie Chart** (Chart.js)
- **Income vs Expense Bar Chart** — last 6 months trend

### 💸 Transactions
- Add / Edit / Delete transactions
- 10 built-in categories: Food, Shopping, Rent, Transport, Entertainment, Bills, Salary, Investment, Freelance, Others
- Filter by month, category, and income/expense type
- Full-text search across description & category
- Paginated transaction list

### 📈 Reports
- Monthly report (income vs expense per month, visual bar comparison)
- Category-wise report with percentage breakdown
- **Export all transactions as CSV**

### 👤 Profile
- Update name & email
- Change password (with current password verification)

### 🎨 UI/UX
- Modern **glassmorphism** dashboard design on a dark gradient background
- Fully responsive & mobile-friendly (collapsible sidebar)
- Toast notifications (react-hot-toast)
- Client-side form validation with inline error messages
- Loading spinners & empty-state illustrations
- Smooth fade/slide animations

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Axios, Chart.js / react-chartjs-2, Tailwind CSS, react-hot-toast, react-icons |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Auth | JSON Web Tokens (JWT), bcryptjs |
| Validation | express-validator (backend), custom validators (frontend) |

---

## 📁 Folder Structure

```
finance-tracker/
├── backend/
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js        # register, login, getMe
│   │   ├── userController.js        # profile update, change password
│   │   ├── transactionController.js # CRUD for transactions
│   │   └── reportController.js      # dashboard stats, reports, CSV export
│   ├── middleware/
│   │   ├── auth.js                  # JWT protect middleware
│   │   ├── errorHandler.js          # centralized error handling
│   │   └── validate.js              # express-validator result handler
│   ├── models/
│   │   ├── User.js                  # User schema (with bcrypt hooks)
│   │   └── Transaction.js           # Transaction schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── transactionRoutes.js
│   │   └── reportRoutes.js
│   ├── utils/
│   │   ├── generateToken.js         # JWT signing helper
│   │   └── seed.js                  # sample data seeder
│   ├── .env.example
│   ├── package.json
│   └── server.js                    # app entry point
│
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js             # axios instance + interceptors
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── ExpensePieChart.jsx
│   │   │   ├── IncomeExpenseBarChart.jsx
│   │   │   ├── TransactionModal.jsx
│   │   │   ├── TransactionTable.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # global auth state
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Transactions.jsx
│   │   │   ├── Reports.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── NotFound.jsx
│   │   ├── utils/
│   │   │   ├── categories.js        # category metadata (icons/colors)
│   │   │   ├── formatCurrency.js
│   │   │   └── exportCSV.js
│   │   ├── App.jsx                  # routes
│   │   ├── main.jsx                 # entry point
│   │   └── index.css                # Tailwind + custom utility classes
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
│
└── README.md
```

---

## 🗄️ Database Design

### `users` collection
| Field | Type | Notes |
|---|---|---|
| name | String | required |
| email | String | required, unique |
| password | String | required, hashed with bcrypt, `select: false` |
| currency | String | default `USD` |
| avatarColor | String | default `#6366f1` |
| createdAt / updatedAt | Date | timestamps |

### `transactions` collection
| Field | Type | Notes |
|---|---|---|
| user | ObjectId | ref: `User`, indexed |
| type | String | `income` \| `expense` |
| category | String | enum of 10 categories |
| amount | Number | > 0 |
| description | String | optional, max 200 chars |
| date | Date | required |
| createdAt / updatedAt | Date | timestamps |

---

## 🔌 REST API Reference

Base URL: `http://localhost:5000/api`

### Auth — `/auth`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a new user |
| POST | `/auth/login` | Public | Log in and receive a JWT |
| GET | `/auth/me` | Private | Get the current logged-in user |

### Users — `/users`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| PUT | `/users/profile` | Private | Update name / email / currency |
| PUT | `/users/change-password` | Private | Change password |

### Transactions — `/transactions`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/transactions` | Private | List transactions (supports `month`, `category`, `type`, `search`, `page`, `limit`) |
| GET | `/transactions/:id` | Private | Get a single transaction |
| POST | `/transactions` | Private | Create a transaction |
| PUT | `/transactions/:id` | Private | Update a transaction |
| DELETE | `/transactions/:id` | Private | Delete a transaction |

### Reports — `/reports`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/reports/dashboard` | Private | Totals, monthly summary, recent transactions, chart data |
| GET | `/reports/monthly?year=2026` | Private | Monthly income/expense breakdown for a year |
| GET | `/reports/category?type=expense&month=2026-07` | Private | Category-wise breakdown |
| GET | `/reports/export` | Private | Download all transactions as CSV |

All private routes require an `Authorization: Bearer <token>` header.

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** v18+
- **MongoDB** running locally (or a MongoDB Atlas connection string)
- **npm**

### 1. Clone / Download the project
```bash
git clone <your-repo-url>
cd finance-tracker
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your own values (see [Environment Variables](#-environment-variables) below).

```bash
# (Optional) seed the database with a demo user + sample transactions
npm run seed

# Start the API in development mode (with nodemon)
npm run dev

# Or in production mode
npm start
```
The backend runs on **http://localhost:5000** by default.

### 3. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
cp .env.example .env
```

```bash
npm run dev
```
The frontend runs on **http://localhost:5173** by default and proxies API calls to the URL set in `VITE_API_URL`.

### 4. Open the app
Visit **http://localhost:5173** in your browser, register a new account (or log in with the demo user if you ran the seed script), and start tracking your finances!

---

## 🔑 Environment Variables

### `backend/.env`
```env
PORT=5000
NODE_ENV=development

MONGO_URI=mongodb://127.0.0.1:27017/finance_tracker

JWT_SECRET=replace_this_with_a_long_random_secret_key
JWT_EXPIRE=7d

CLIENT_URL=http://localhost:5173
```

### `frontend/.env`
```env
VITE_API_URL=http://localhost:5000/api
```

> ⚠️ Never commit your real `.env` files. Only `.env.example` files are tracked in version control.

---

## 🌱 Sample MongoDB Data

Running `npm run seed` inside `backend/` creates:

**Demo user:**
```
Email:    demo@financetracker.com
Password: demo1234
```

**Sample transaction document:**
```json
{
  "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
  "user": "64f1a2b3c4d5e6f7a8b9c0d0",
  "type": "expense",
  "category": "Food",
  "amount": 45.99,
  "description": "Food expense",
  "date": "2026-07-03T00:00:00.000Z",
  "createdAt": "2026-07-03T10:15:00.000Z",
  "updatedAt": "2026-07-03T10:15:00.000Z"
}
```

The seeder generates ~3 months of realistic transactions: a monthly salary, occasional freelance/investment income, and 8–15 random expenses per month across all expense categories.

---

## 🧪 Testing the API (quick reference)

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","password":"secret123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"secret123"}'

# Create a transaction (replace TOKEN)
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"type":"expense","category":"Food","amount":25.50,"description":"Lunch","date":"2026-07-06"}'
```

---

## 🖥️ Scripts Reference

### Backend (`/backend`)
| Script | Description |
|---|---|
| `npm run dev` | Start server with nodemon (auto-restart) |
| `npm start` | Start server in production mode |
| `npm run seed` | Seed database with demo user + transactions |

### Frontend (`/frontend`)
| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## 📦 Deployment Notes

- **Backend**: Deploy to Render, Railway, or any Node host. Set the environment variables listed above; use a MongoDB Atlas cluster for `MONGO_URI` in production.
- **Frontend**: Run `npm run build` and deploy the `dist/` folder to Vercel, Netlify, or any static host. Set `VITE_API_URL` to your deployed backend's URL.
- Update `CLIENT_URL` in the backend `.env` to match your deployed frontend's origin (for CORS).

---

## 📄 License

This project is open source and available for personal and educational use.

---

**Built with ❤️ using the MERN stack.**
