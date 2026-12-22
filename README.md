# User Authentication System

Signup and login app built with React, Express, MongoDB, JWT and bcrypt.

## Features

- Register with name, email and password
- Passwords hashed with bcrypt before saving
- Login with email and password, returns a JWT (valid for 1 hour)
- Protected dashboard route using JWT middleware
- Logout (server bumps `tokenVersion`, so old tokens stop working)
- Dashboard shows the logged-in user's info
- Bonus: tokens expire after 1 hour, and the client logs the user out on 401
- Bonus: roles (`user` / `admin`) - the first user to register becomes admin and can open the Users page

## Project structure

```text
server/
  server.js            express app entry
  db.js                mongo connection (in-memory fallback for dev)
  models/User.js       mongoose schema
  middleware/auth.js   signToken, protect, adminOnly
  routes/auth.js       /register /login /me /logout
  routes/users.js      GET /api/users (admin only)
client/
  src/
    api.js             fetch wrapper with token + 401 handling
    context/AuthContext.jsx
    components/        Navbar, ProtectedRoute
    pages/             Login, Register, Dashboard, Admin
```

## How to run

1. Database (local MongoDB on port 27017)

   ```bash
   cd server
   npm run db
   ```

   This uses the `mongod` binary that `mongodb-memory-server` downloaded, so you do
   not need to install MongoDB yourself. Data is saved in `server/data/db` and stays
   there between restarts. Keep this terminal open.

2. Server

   ```bash
   cd server
   cp .env.example .env    # then edit JWT_SECRET if you use your own
   npm install
   npm run dev
   ```

   `server/.env` points to `mongodb://127.0.0.1:27017/auth-app`. To use MongoDB Atlas
   instead, replace `MONGO_URI` with your Atlas connection string. If `MONGO_URI` is
   empty, the server falls back to a temporary in-memory database (data is lost on stop).

3. Client

   ```bash
   cd client
   npm install
   npm run dev
   ```

   Open <http://localhost:5173>. Vite proxies `/api` to <http://localhost:5000>.

## Deploying frontend and backend separately

- Deploy `server/` as a Node.js service using `npm start`. Set `MONGO_URI` to a
  persistent MongoDB connection string, `JWT_SECRET` to a long random secret,
  and `CLIENT_URL` to the exact deployed frontend origin (for example,
  `https://your-app.example.com`, without a trailing slash). The hosting
  provider usually supplies `PORT`.
- Deploy `client/` as a static Vite site using `npm run build`. Set
  `VITE_API_URL` to the backend API base URL, including `/api` (for example,
  `https://your-api.example.com/api`), then rebuild/redeploy the frontend.
- For Vercel, set the project root directory to `client/`; `client/vercel.json`
  rewrites app routes such as `/login` to the SPA entry point.
- Check that `https://your-api.example.com/api/health` responds with
  `{"status":"ok"}`. Configure `CLIENT_URL` on the backend to match the
  frontend's deployed origin exactly.

Vite embeds `VITE_API_URL` at build time, so changing it on the hosting
dashboard requires a new frontend deployment. Do not put database credentials
or `JWT_SECRET` in frontend environment variables.

## API

| Method | Route             | Access     | Body                        |
| ------ | ----------------- | ---------- | --------------------------- |
| POST   | /api/auth/register| public     | name, email, password       |
| POST   | /api/auth/login   | public     | email, password             |
| GET    | /api/auth/me      | logged in  | -                           |
| POST   | /api/auth/logout  | logged in  | -                           |
| GET    | /api/users        | admin only | -                           |

Send the token as `Authorization: Bearer <token>`.
