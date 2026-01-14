GigFlow – Freelance Marketplace Platform

A full-stack freelance marketplace built with the MERN stack, showcasing transaction-safe hiring, real-time notifications, and race-condition-proof backend logic.

⚠️ Built to demonstrate real-world backend engineering patterns using MongoDB transactions & Socket.io.

✨ Features

🔐 Secure JWT Authentication (HttpOnly Cookies)

🧾 Gig Management (CRUD + Search & Filter)

💰 Bid System (Submit & View Bids)

🔒 Atomic Hiring Logic using MongoDB Transactions

🔔 Real-time Notifications with Socket.io

📱 Responsive UI with Tailwind CSS

⚔️ Race Condition Proof Hiring Flow

🧰 Tech Stack
Frontend
React 18
Vite
Tailwind CSS
React Router

Backend
Node.js
Express.js
Socket.io
Database
MongoDB
Mongoose (Transactions)
Authentication
JWT
HttpOnly Cookies
State Management
React Context API

⚡ Quick Start
Prerequisites

Node.js 18+
MongoDB (Local or Atlas)
npm / yarn

1️⃣ Clone & Install
git clone <your-repo-url>
cd gigflow

Backend
cd backend
npm install

Frontend
cd ../frontend
npm install

2️⃣ Environment Variables

Create backend/.env

NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gigflow
JWT_SECRET=your-super-secret-key
CLIENT_URL=http://localhost:3000

3️⃣ Seed Demo Data
cd backend
npm run seed

Demo Accounts

👩‍💼 Client

alice@client.com
password123


👨‍💻 Freelancer

bob@freelancer.com
password123

4️⃣ Run Application
# Backend
npm run dev

# Frontend
npm run dev


🌐 http://localhost:3000

🎮 Demo Flow

Login as Alice

Browse sample gigs

View bids → Hire Bob

Bob receives instant real-time notification

Open 2 tabs → attempt parallel hiring
✅ Only one succeeds (transaction enforced)

🏗️ Project Structure
gigflow/
├── backend/
│   ├── models/        # User, Gig, Bid schemas
│   ├── routes/        # Auth, Gigs, Bids, Hiring
│   ├── middleware/    # JWT auth
│   ├── server.js      # Express + Socket.io
│   └── seeder.js      # Demo data
├── frontend/
│   ├── src/
│   │   ├── context/      # Auth & Socket contexts
│   │   ├── pages/        # GigList, GigDetails
│   │   └── components/   # NotificationBell
│   └── vite.config.js

🔒 Transaction-Safe Hiring (MongoDB)
await session.withTransaction(async () => {
  // Gig assigned
  // One bid hired
  // Others rejected
});


✔ Prevents race conditions
✔ Guarantees data consistency

🔔 Real-time Notifications
io.to(freelancerSocketId).emit("hired", { gigTitle });


✔ Instant feedback
✔ No polling

🌐 API Endpoints
Category	Method	Endpoint	Description
Auth	POST	/api/auth/register	Register user
Auth	POST	/api/auth/login	Login
Gigs	GET	/api/gigs	Fetch gigs
Gigs	POST	/api/gigs	Create gig
Bids	POST	/api/bids	Submit bid
Bids	GET	/api/bids/:gigId	View bids
Hiring	PATCH	/api/bids/:bidId/hire	Hire freelancer
📸 Screenshots

Add screenshots to /screenshots and update paths below








🛠️ Scripts
# Development
npm run dev
npm run seed
npm run fresh

# Production
npm run build
npm run start

🎯 Race Condition Testing

Open two browser tabs

Hire different freelancers simultaneously

✅ Only one hire succeeds

🚀 Production Deployment

MongoDB Atlas (Replica Set)

Backend: Vercel

Frontend: Vercel

Update .env with production URLs before deploy.

👨‍💻 Author Abhishek Yadav
