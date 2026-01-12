# React + MongoDB Full Stack Application

This is a **full-stack web application** built with **React** on the frontend and **Node.js / Express with MongoDB** on the backend. The project is structured into two main folders: `frontend` and `backend`.

> ⚠️ Note: The frontend does **not** require a `.env` file. The backend **does** require environment variables.

---

## 📁 Project Structure

```
project-root/
│
├── backend/
│   ├── node_modules/
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env   ← required
│
├── frontend/
│   ├── node_modules/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js / webpack config
│
└── README.md
```

---

## 🖥️ Frontend (React)

* Built with **React**
* Communicates with the backend via HTTP (REST API)
* Does **not** require any environment variables

### 📦 Install & Run Frontend

```bash
cd frontend
npm install
npm run dev   # or npm start
```

The frontend will typically run on:

```
http://localhost:3000
```

(or `5173` if using Vite)

---

## 🗄️ Backend (Node.js + Express + MongoDB)

* Built with **Node.js** and **Express**
* Uses **MongoDB** as the database
* Handles authentication using **JWT (JSON Web Tokens)**
* Requires environment variables stored in a `.env` file

### 📦 Install & Run Backend

```bash
cd backend
npm install
npm run dev   # or npm start
```

The backend will typically run on:

```
http://localhost:5000
```

---

## 🔐 Backend Environment Variables

Create a `.env` file inside the `backend` folder with the following variables:

```env
JWT_SECRET=your_jwt_secret_here
MY_EMAIL=your_email@example.com
MY_PASSWORD=your_email_or_service_password
MONGO_URI=your_mongodb_connection_string
```

### 🔎 Variable Explanation

| Variable      | Description                                             |
| ------------- | ------------------------------------------------------- |
| `JWT_SECRET`  | Secret key used to sign and verify JWT tokens           |
| `MY_EMAIL`    | Email used for admin dashboard                          |
| `MY_PASSWORD` | Password used for admin dashboard                       |
| `MONGO_URI`   | MongoDB connection string (Atlas)                       |

---

## 🔑 Authentication

* JWT is used for user authentication
* Tokens are generated on login and verified on protected routes
* Ensure `JWT_SECRET` is kept **private and secure**

---

## 🚀 Technologies Used

### Frontend

* React
* JavaScript (ES6+)
* HTML / CSS
* Fetch / Axios

### Backend

* Node.js
* Express
* MongoDB & Mongoose
* JSON Web Token (JWT)
* dotenv

---

## 🧪 Development Tips

* Make sure MongoDB is running (local or Atlas)
* Never commit your `.env` file
* Use `nodemon` for backend development
* Use browser dev tools for debugging frontend API calls

---

## 📜 License

This project is for learning and development purposes.

---

## 👤 Author

Sadiq Abbas

---

If you need this README customized (Vite vs CRA, auth flow, deployment steps, etc.), feel free to ask 👍
