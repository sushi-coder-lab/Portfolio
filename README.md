# Sushil Mandavi — Full-Stack Developer Portfolio

A modern, dark-themed MERN-style personal portfolio website built for **Sushil Mandavi**, an aspiring Frontend Developer from Chhattisgarh, India.

The application pairs a clean, Linear/Vercel-inspired React frontend with an Express.js + MongoDB REST API backend so projects, technical skills, leadership experience, and recruiter contact inquiries are backed by a real database.

---

## Project Architecture

```text
portpolio/
├── frontend/                  # React + Vite + Tailwind CSS client
│   ├── public/
│   │   ├── images/projects/   # Project preview graphics
│   │   ├── favicon.svg
│   │   └── Sushil_Mandavi_Resume.pdf  # Placeholder PDF (replace with final resume)
│   └── src/
│       ├── components/        # Reusable UI components (Navbar, Footer, Cards, Timeline)
│       ├── context/           # PortfolioContext for API state management
│       ├── hooks/             # usePortfolioData, useActiveSection
│       ├── pages/             # HomePage, ProjectDetailPage, NotFoundPage
│       ├── sections/          # Hero, About, Skills, Projects, Experience, Education, Problem Solving, Contact
│       ├── services/          # Axios API client (api.js)
│       └── utils/             # Constants & form validation
├── backend/                   # Node.js + Express + Mongoose REST API
│   ├── config/                # MongoDB connection helper
│   ├── controllers/           # MVC route handlers
│   ├── middleware/            # Error handler, rate limiters, timing-safe admin auth
│   ├── models/                # Contact, Project, Skill, Experience Mongoose schemas
│   ├── routes/                # Express routers (/api/contact, /api/projects, /api/skills, /api/experience, /api/admin)
│   ├── utils/                 # Sanitization, seed data, and idempotent database seeder
│   └── server.js              # Express application entry point
├── .gitignore
└── README.md
```

---

## Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, React Router DOM, Axios, Lucide React, Framer Motion
- **Backend:** Node.js, Express.js, Mongoose ODM, Helmet, CORS, Express Rate Limit, Validator, Morgan
- **Database:** MongoDB

---

## Environment Variables

Create `.env` files in both `backend/` and `frontend/` (templates are provided in `.env.example`):

### `backend/.env`
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
# Optional: required only if using /api/admin/* endpoints (minimum 24 characters)
# ADMIN_API_KEY=replace_with_a_secure_random_key
```

### `frontend/.env`
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Local Setup & Running

### 1. Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally or a MongoDB Atlas connection string

### 2. Backend Setup
```bash
cd backend
npm install
# Configure backend/.env with your MONGODB_URI
npm run seed    # Optional: resets and seeds projects, skills, and experience
npm run dev     # Starts API on http://localhost:5000
```
> Note: On startup, the server also automatically seeds `projects`, `skills`, and `experience` if those collections are empty.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev     # Starts Vite dev server on http://localhost:5173
```

---

## API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Server health check |
| `GET` | `/projects` | List all projects (`?featured=true` supported) |
| `GET` | `/projects/:id` | Get single project by MongoDB `_id` or `slug` |
| `GET` | `/skills` | List categorized technical skills |
| `GET` | `/experience` | List experience and leadership timeline entries |
| `POST` | `/contact` | Validate and store a contact inquiry in MongoDB (rate-limited) |
| `GET` | `/admin/contacts` | Protected future admin endpoint (requires `Bearer ADMIN_API_KEY`) |
| `POST/PUT/DELETE` | `/admin/projects` | Protected future admin CRUD endpoints |
| `PUT` | `/admin/skills` | Protected future admin skill category upsert |
| `PUT` | `/admin/experience/:id` | Protected future admin experience update |

### `POST /api/contact` Request Body
```json
{
  "name": "Recruiter Name",
  "email": "recruiter@company.com",
  "subject": "Frontend Developer Opportunity",
  "message": "Hi Sushil, we would like to schedule an introductory call."
}
```

---

## Security & Privacy Practices

- Environment variables managed with `dotenv` and excluded via `.gitignore`.
- HTTP security headers enforced with `helmet`.
- Strict CORS origin allowlist via `CLIENT_URL`.
- Rate limiting on `/api` and strict rate limiting (5 requests / 15 min) plus duplicate-submission checks on `POST /api/contact`.
- Client-side and server-side input validation and sanitization using `validator` and Mongoose schemas.
- Centralized error handler that prevents leaking stack traces or internal server details to clients.
- Admin routes protected by timing-safe token verification (`crypto.timingSafeEqual`) and disabled by default unless `ADMIN_API_KEY` (>= 24 characters) is configured.

---

## Customization Checklist

Before deploying to production:
1. Replace `frontend/public/Sushil_Mandavi_Resume.pdf` with your final resume PDF.
2. Replace the email placeholder in `frontend/src/utils/constants.js` (`emailPlaceholder`, `isEmailPlaceholder: false`).
3. Add real GitHub and Live Demo URLs to your projects in `backend/utils/seedData.js` (and re-run `npm run seed`) or update them directly in MongoDB.
4. Replace the profile photo placeholder in `frontend/src/sections/HeroSection.jsx` with your headshot image.

---

## Deployment Guide

- **Database:** Provision a free MongoDB Atlas cluster and copy the connection URI to `MONGODB_URI`.
- **Backend (Render / Railway):** Deploy the `backend/` directory with `npm start`, setting `PORT`, `MONGODB_URI`, and `CLIENT_URL` (your deployed frontend URL).
- **Frontend (Vercel / Netlify):** Deploy the `frontend/` directory with build command `npm run build`, output directory `dist`, and environment variable `VITE_API_URL` pointing to `https://your-backend-domain.com/api`.
