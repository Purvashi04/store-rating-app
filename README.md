# Store Rating App

This application allows users to view stores and add ratings.
It is built with **NestJS** (Backend) and **React + Vite** (Frontend), using **SQLite** for the database.

## Prerequisites
- Node.js (v18+)

## How to Run

### Backend
1. Open a terminal.
2. Navigate to `backend`:
   ```bash
   cd backend
   ```
3. Install dependencies (if not already):
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm run start:dev
   ```
   The backend runs on `http://localhost:3000`.

### Frontend
1. Open a new terminal.
2. Navigate to `frontend`:
   ```bash
   cd frontend
   ```
3. Install dependencies (if not already):
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend runs on `http://localhost:5173` (or similar).

## Features
- List Stores
- Add New Store
- Rate Stores (1-5 stars + Comment)
- Glassmorphism UI
