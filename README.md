# ⭐ Store Rating Platform

A full-stack Store Rating Platform where users can browse stores, submit ratings, and manage reviews. The platform supports role-based access control with Admin, Store Owner, and User dashboards.

---

## 🚀 Features

### 👤 User

* Register and Login using JWT Authentication
* Browse all stores
* Search stores by Name, Email, and Address
* Submit ratings and reviews
* Update own ratings
* View profile information

### 🏪 Store Owner

* Dashboard with store statistics
* View users who rated their store
* Monitor average ratings
* Manage store information

### 🛡️ Admin

* Manage Users
* Manage Stores
* Manage Ratings
* Dashboard Analytics
* View Platform Statistics

---

## 🛠 Tech Stack

### Frontend

* React 19
* Vite
* Tailwind CSS
* Redux Toolkit
* Axios
* React Router DOM
* Framer Motion
* React Toastify
* Recharts

### Backend

* Node.js
* Express.js
* MySQL
* Sequelize ORM
* JWT Authentication
* bcryptjs

---

## 📁 Project Structure

```text
Store-Rating-Platform
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── repositories
│   │   ├── routes
│   │   ├── services
│   │   └── validations
│   │
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/Store-Rating-Platform.git
```

```bash
cd Store-Rating-Platform
```

---

## Backend Setup

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create `.env`

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=store_rating
DB_USER=root
DB_PASSWORD=your_password

JWT_SECRET=your_jwt_secret
```

Run backend:

```bash
npm run dev
```

Server:

```text
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run frontend:

```bash
npm run dev
```

Application:

```text
http://localhost:5173
```

---

## API Base URL

```text
http://localhost:5000/api
```

---

## Authentication

JWT-based authentication is used.

Roles:

* ADMIN
* OWNER
* USER

Protected routes are secured using middleware.

---

## Database

MySQL Database

Tables:

* Users
* Stores
* Ratings

Relationships:

```text
User 1 ---- * Rating
Store 1 ---- * Rating
```

---

## Future Enhancements

* Store Approval Workflow
* Rating Moderation
* Analytics Dashboard
* Email Notifications
* Image Uploads
* Pagination & Advanced Filters

---

## Author

**Omkar Ramchandra Bhange**

BE Computer Engineering

SB Patil College of Engineering

---

## License

This project is created for learning and portfolio purposes.
