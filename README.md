# 🚀 SpaceConnect - Space Learning & Career Platform

[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/) [![Node.js](https://img.shields.io/badge/Node.js-20-green)](https://nodejs.org/) [![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green)](https://mongodb.com/) [![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-blue)](https://tailwindcss.com/)

## 📖 Description

SpaceConnect is a modern full-stack platform for space enthusiasts to learn, connect, and find career opportunities in the space industry. Explore courses, join discussions, track progress, and discover jobs/internships.

## ✨ Features

- 👤 JWT Authentication & Profile Management (avatar upload)
- 📚 Space Courses with Enrollment & Progress Tracking
- 💬 Community Forum (posts, likes, comments)
- 🚀 Job/Internship Listings with Filters
- 🌙 Dark Mode (default) & Responsive Design
- ⚡ Smooth Animations & Loading States
- 🛡️ Secure Backend (bcrypt, protected routes)

## 🛠️ Tech Stack

| Frontend     | Backend           | Database      | Others                            |
| ------------ | ----------------- | ------------- | --------------------------------- |
| React + Vite | Node.js + Express | MongoDB Atlas | TailwindCSS, JWT, Axios, Mongoose |

## 📸 Screenshots

<!-- Add screenshots here after running -->

```
[Login/Dashboard Preview]
[Course Enrollment]
[Community Posts]
[Job Listings]
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (free tier)
- Git

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/spaceconnect.git
cd spaceconnect
```

### 2. Backend Setup

```bash
cd server
cp .env.example .env
# Edit .env: MONGODB_URI=your_atlas_connection_string, JWT_SECRET=your_secret
npm install
npm run seed  # Optional: populate dummy data
npm run dev   # http://localhost:5000
```

### 3. Frontend Setup

```bash
cd ../client
npm install
npm run dev   # http://localhost:3000
```

### 4. Environment Variables (server/.env)

```
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/spaceconnect
JWT_SECRET=your_super_secure_jwt_secret_key_here_min32chars
PORT=5000
```

## 📁 Project Structure

```
├── client/           # React + Vite + Tailwind
├── server/           # Express + MongoDB MVC
├── README.md
├── TODO.md
└── .env.example
```

## 🔍 API Endpoints

| Method | Endpoint           | Auth | Description    |
| ------ | ------------------ | ---- | -------------- |
| POST   | /api/auth/register | -    | Create account |
| POST   | /api/auth/login    | -    | Login          |
| GET    | /api/courses       | -    | Get courses    |
| POST   | /api/posts         | ✅   | Create post    |

## 🤝 Contributing

Fork, PR, follow code style.

## 📈 Future Improvements

- Real-time chat (Socket.io)
- Video lessons
- Payment integration
- Advanced search

## 👑 Credits

**Developed by Jayaditya Malviya**

---

⭐ Star on GitHub if useful!
