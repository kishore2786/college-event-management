# College Event Management System

A B.Tech IT mini project using React, Node.js, Express and MongoDB. It supports student and admin accounts, event registration, and event administration.

## Folder structure
```
college-event-management/
  client/                 # React + Vite Liquid Glass interface
  server/                 # Express REST API and MongoDB models
  .env.example            # Environment variable template
```

## Windows setup
1. Install [Node.js LTS](https://nodejs.org/) and MongoDB Community Server. Start MongoDB (default port: 27017).
2. In PowerShell, from this folder, run:
```powershell
Copy-Item .env.example server\.env
npm install
npm install --prefix server
npm install --prefix client
npm run seed
npm run dev
```
3. Open `http://localhost:5173`.

The seed command creates the admin from `server/.env` and sample events. Change the supplied admin password before a real demonstration. Do not commit `.env`.

## Testing checklist
- Register a student, then log in.
- Open Events and register for one event.
- Check My Dashboard for the registration.
- Log out, then log in using the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`.
- Use Admin Dashboard to add, edit, delete an event and inspect registrations.

## API overview
`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`;
`GET /api/events`, `POST /api/events/:id/register`; admin-only `POST/PUT/DELETE /api/events` and `GET /api/events/:id/registrations`.

## Deploy (Vercel + Render + MongoDB Atlas)
Local MongoDB cannot be accessed by Render. Create a free MongoDB Atlas database and use its `mongodb+srv://...` connection string as `MONGODB_URI` on Render.

1. Push this folder to a GitHub repository.
2. In Render, create a **Web Service** from that repository. Select `server` as the root directory, then add the values listed in `render.yaml`: `MONGODB_URI`, `CLIENT_URL`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD`. Render generates `JWT_SECRET` automatically.
3. In Vercel, import the same repository and set the root directory to `client`. Add `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`.
4. After Vercel gives you its URL, set Render's `CLIENT_URL` to that URL and redeploy Render.
5. In the Render Shell run `npm run seed` once to create the Atlas admin and sample events.
