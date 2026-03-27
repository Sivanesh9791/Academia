# Teacher Management System (Academia)

A production-ready full-stack MERN application for managing teachers and users.

## Tech Stack
- **Database**: MongoDB (Mongoose ORM)
- **Backend**: Node.js, Express.js (bcryptjs, jsonwebtoken, helmet, express-validator)
- **Frontend**: React.js (Vite), TailwindCSS, React Router DOM v6, Axios, React Hook Form, TanStack React Query

## Project Structure
```text
/
  /backend
    /config         # DB configuration
    /controllers    # Request handlers
    /middleware     # Auth and error middleware
    /models         # Mongoose schemas (AuthUser, Teacher)
    /routes         # API endpoints
    /utils          # Helper functions (JWT generator)
    server.js       # Entry point
  /db
    seed.js         # Database seeder script
    schema-export.json # Database schema documentation
  /frontend
    /src
      /api          # Axios instance and interceptors
      /components   # Reusable UI components
      /context      # Global state (AuthContext)
      /hooks        # Custom React hooks
      /pages        # Route views
      /utils        # Helper functions
      App.jsx       # Main routing
      main.jsx      # React DOM entry
```

## Prerequisites
- Node.js (v16+)
- MongoDB (Running locally on port 27017, or update URI in `.env`)

## Setup Steps

### Backend
1. `cd backend`
2. `npm install`
3. Create `.env` (or run `cp .env.example .env` if it exists) and add `MONGO_URI`, `JWT_SECRET`, `PORT`. Defaults have been set.
4. (Optional) From project root, run `node db/seed.js` to seed 10 initial sample records.
5. `npm run dev` (Runs on `http://localhost:5000`)

### Frontend
1. `cd frontend`
2. `npm install`
3. The `.env` file should have `VITE_API_URL=http://localhost:5000/api`.
4. `npm run dev` (Runs on Vite's default dev port)

## API Documentation

### Auth
- `POST /api/auth/register` (body: email, first_name, last_name, password, phone_number, university_name, gender, year_joined, subject_specialization, experience_years) -> `{ success, message, token, user }`
- `POST /api/auth/login` (body: email, password) -> `{ success, token, user }`
- `GET /api/auth/me` (headers: Authorization) -> `{ success, data }`

### Teachers (Protected)
- `GET /api/teachers` (query: page, limit, gender) -> `{ success, data, page, pages, total }`
- `POST /api/teachers` (body: teacher data matching schema) -> `{ success, data }`
- `PUT /api/teachers/:id` (body: updated teacher data) -> `{ success, data }`
- `DELETE /api/teachers/:id` -> `{ success, message }`

### Users (Protected)
- `GET /api/users` (query: page, limit, search) -> `{ success, data, page, pages, total }`

### Dashboard (Protected)
- `GET /api/dashboard/stats` -> `{ success, data: {totalUsers, totalTeachers, newestJoinYear, recentTeachers} }`

## Database Schema
Please refer to `db/schema-export.json` at the root level.

## Screenshots
*(Insert screenshots of the Dashboard, Data Tables, and Modals here)*
