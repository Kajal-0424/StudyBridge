# StudyBridge - Student Donation Platform

StudyBridge is a full-stack MERN application designed to help students donate unused educational resources (Books, Laptops, Stationery, etc.) to other students in need.

## Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS v4, Framer Motion, React Router DOM, Axios
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs

## Folder Structure
```text
StudyBridge/
├── backend/            # Express.js API Server
│   ├── controllers/    # API logic (auth, donations, requests)
│   ├── middleware/     # Auth and error middlewares
│   ├── models/         # Mongoose schemas (User, Donation, Request)
│   ├── routes/         # Express routes
│   └── server.js       # Entry point
├── src/                # Frontend React application
│   ├── components/     # Reusable UI components
│   ├── context/        # React Context (AuthContext)
│   ├── pages/          # Main application views
│   └── services/       # Axios API config
├── package.json        # Frontend dependencies
└── vite.config.js      # Vite configuration
```

## Setup Guide

### 1. Start the Backend Server

First, configure your MongoDB connection:
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a `.env` file and add your secrets (or rely on the local defaults):
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/studybridge
   JWT_SECRET=supersecretkey
   ```

   If you want to use MongoDB Atlas instead of a local database, set `MONGO_URI` like this:
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/studybridge?retryWrites=true&w=majority
   ```
3. Start the Node.js server:
   ```bash
   npm run dev
   ```

### 2. Start the Frontend App

1. Open a new terminal window at the root of the project (`StudyBridge`).
2. Install any remaining frontend dependencies (if you haven't already):
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the provided `localhost` URL in your browser.

## Features Built
- **User Authentication**: JWT-based login/register flow.
- **Donation System**: Browse, filter, and upload new donations with ease.
- **Dashboard**: Track your listed donations and active requests.
- **Responsive UI**: Glassmorphism aesthetic with Framer Motion animations.
