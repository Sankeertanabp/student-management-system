# Student Management System (MERN)

A full-stack student management application built with MongoDB, Express.js, React.js and Node.js. It provides authenticated staff access, student record management, attendance recording and a dashboard.

## Features

- Staff registration and login using JWT authentication.
- Password hashing with bcrypt.
- Role-aware API foundation (`admin` and `teacher`); public registration creates teacher accounts only.
- Dashboard summary: total students, active students, attendance records and recent student records.
- Student CRUD: create, view, edit, delete, search and filter.
- Attendance: record a student's attendance for a date, prevent duplicate entries for the same student/date, and view recent records.
- Server-side validation, centralized error handling, protected routes, security headers and rate limiting.
- Responsive React interface.
- Automated backend tests for health and validation behavior.

## Technology

- Frontend: React, Vite, React Router, Axios
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB
- Authentication: JSON Web Tokens and bcrypt
- Validation/security: express-validator, Helmet, CORS, express-rate-limit
- Testing: Node.js test runner and Supertest

## Architecture

```text
student-management-system/
├── backend/
│   ├── src/
│   │   ├── config/       # MongoDB connection
│   │   ├── middleware/   # Authentication and error handling
│   │   ├── models/       # User, Student and Attendance schemas
│   │   ├── routes/       # REST API routes
│   │   ├── utils/        # Async wrapper and helpers
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   └── .env.example
└── frontend/
    └── src/
        ├── components/
        ├── context/
        ├── pages/
        ├── services/
        └── ...
```

## Prerequisites

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm
- MongoDB local installation or a MongoDB Atlas database

## Setup

### 1. Configure the backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and update the values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_management
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Create the first administrator:

```bash
npm run seed:admin
```

The seed script reads `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`. Add these values before running it. The default seed credentials are not provided.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

### 2. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## First login

Use the administrator email and password configured in `backend/.env` for the seed script. Staff can also register from the registration screen; self-registration creates a teacher account, not an administrator.

## API overview

All endpoints are prefixed with `/api`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | API health |
| POST | `/auth/register` | Public | Register teacher |
| POST | `/auth/login` | Public | Login |
| GET | `/auth/me` | Authenticated | Current user |
| GET | `/students` | Authenticated | List/search students |
| POST | `/students` | Authenticated | Create student |
| GET | `/students/:id` | Authenticated | Get student |
| PUT | `/students/:id` | Authenticated | Update student |
| DELETE | `/students/:id` | Admin | Delete student |
| GET | `/dashboard/summary` | Authenticated | Dashboard statistics |
| GET | `/attendance` | Authenticated | List attendance |
| POST | `/attendance` | Authenticated | Record attendance |

### Example student payload

```json
{
  "name": "Aarav Kumar",
  "email": "aarav@example.com",
  "rollNumber": "CS2026001",
  "department": "Computer Science",
  "year": 2,
  "phone": "9876543210",
  "status": "Active"
}
```

### Example attendance payload

```json
{
  "studentId": "MongoDB student document ID",
  "date": "2026-12-16",
  "status": "Present"
}
```

## Testing

Backend tests:

```bash
cd backend
npm test
```

The tests include a health endpoint check and invalid-input validation. For full database integration testing, configure a test MongoDB database and extend the test suite with seeded test records.

## Build

```bash
cd frontend
npm run build
```

## Code0 AI development experience (complete this honestly)

The assessment requires actual use of the Code0 VS Code extension. Use Code0 during your development, then replace this section with your real prompts, observations and verification. Do not claim that Code0 performed work unless you actually used it.

Record 3–5 activities:

1. **React component development**
   - Prompt used: [paste the actual prompt]
   - Code0 suggestion: [summarize what it suggested]
   - Independent verification: [describe browser checks and code review]
   - Outcome: [what you kept or changed]

2. **Express API implementation**
   - Prompt used: [paste the actual prompt]
   - Code0 suggestion: [summarize]
   - Independent verification: [test request/response, status codes and validation]
   - Outcome: [result]

3. **MongoDB schema and integration**
   - Prompt used: [paste the actual prompt]
   - Code0 suggestion: [summarize]
   - Independent verification: [verify documents and constraints in MongoDB]
   - Outcome: [result]

4. **Debugging**
   - Prompt used: [paste the actual prompt]
   - Code0 suggestion: [summarize]
   - Independent verification: [reproduce issue and confirm fix]
   - Outcome: [result]

5. **Refactoring/testing**
   - Prompt used: [paste the actual prompt]
   - Code0 suggestion: [summarize]
   - Independent verification: [run tests/build and inspect changes]
   - Outcome: [result]

## Manual test checklist

- [ ] Register a teacher account and log in.
- [ ] Log out and confirm protected pages redirect to login.
- [ ] Add a student with valid data.
- [ ] Try submitting without required fields and confirm validation appears.
- [ ] Search by student name, email or roll number.
- [ ] Edit a student and verify the updated record.
- [ ] Record attendance and verify it appears in the attendance list.
- [ ] Try recording attendance twice for the same student/date and confirm duplicate handling.
- [ ] Log in as admin and delete a student.
- [ ] Confirm dashboard counts update after changes.
- [ ] Run `npm test` and `npm run build`.

## Known limitations / next improvements

- This is an assessment starter application, not a production student information system.
- Attendance is recorded one student at a time; bulk attendance and monthly reports can be added.
- Student photo upload, CSV import/export, pagination and password reset are not included.
- JWT is stored in browser local storage for simplicity in this demo. A production deployment should consider secure, httpOnly cookies and CSRF protections.
- Configure HTTPS, strong secrets, backups, monitoring and production CORS settings before deployment.

## Screenshots / demonstration

Add screenshots of the login, dashboard, student list, student form and attendance screen to a `screenshots/` folder. Add a short demo video link here before submission.

## GitHub submission

Create a **public** repository, push this project, verify that `.env` and secrets are excluded, and add your repository URL here.
