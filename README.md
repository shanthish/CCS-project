# Tamil Nadu Secure Online Voting System

A modern, secure, and responsive e-voting platform inspired by Tamil Nadu state elections.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Framer Motion, Chart.js, Lucide Icons, Axios, Sonner.
- **Backend**: Node.js, Express, MongoDB.
- **Security**: JWT Authentication, Bcrypt (Password Hashing), AES-256 (Vote Encryption), SHA-256 (Integrity Hashing).

## Features
- **Modern UI**: TN-inspired palette (Maroon, White, Green) with glassmorphism and smooth animations.
- **Bilingual Support**: Toggle between Tamil and English.
- **Secure Voting**: Prevents double voting and ensures vote integrity.
- **Admin Dashboard**: Visual insights into election results using charts.

## Setup Instructions

### 1. Prerequisites
- Node.js installed.
- MongoDB Compass (Local) running on `mongodb://localhost:27017`.

### 2. Backend Setup
1. CD into `backend` folder.
2. Run `npm install`.
3. Start the server: `npm start` (or `node server.js`).
4. **Seed Candidates**: Send a POST request to `http://localhost:5000/api/candidates/seed` to populate the initial candidates. You can use Postman or a simple curl command.

### 3. Frontend Setup
1. CD into `frontend` folder.
2. Run `npm install`.
3. Start the dev server: `npm run dev`.

## Local Execution (One Command)
If you have `concurrently` installed:
`npx concurrently "cd backend && npm start" "cd frontend && npm run dev"`

## Default Admin/Voter
You can create an admin or voter using the "Signup" page. Choose the role during registration.
