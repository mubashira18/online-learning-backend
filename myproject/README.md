Online Learning Backend (Express + MongoDB)

Setup

1. Create `.env` in project root:

PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/online_learning
JWT_SECRET=supersecret

2. Install deps and run:

npm install
npm run dev

API Overview

- POST /api/auth/register/learner
- POST /api/auth/register/educator
- POST /api/auth/login
- GET /api/courses | GET /api/courses/:id | POST /api/courses/:id/enroll (auth)
- GET /api/lessons/:id (auth) | POST /api/lessons/:id/progress (auth)
- GET /api/subscriptions/plans | POST /api/subscriptions/purchase (auth)
- GET /api/educators | GET /api/educators/:id
- GET /api/live-classes/schedule | POST /api/live-classes/schedule (educator)
- POST /api/live-classes/:id/join (auth) | POST /api/live-classes/:id/questions (auth)
- GET /api/tests | POST /api/tests/:id/start (auth) | POST /api/tests/:sessionId/submit (auth)
- POST /api/doubts (auth) | GET /api/doubts/my (auth) | POST /api/doubts/:id/answer (educator)
- GET /api/materials/course/:courseId (auth) | POST /api/materials/:id/download (auth)
- GET /api/progress/dashboard (auth) | GET /api/progress/course/:courseId (auth)
- GET /api/search?q=...&type=course|educator|lesson

Notes

- MongoDB via Mongoose. Passwords hashed with bcryptjs. JWT auth in Authorization: Bearer <token>.
- Validation via express-validator. Central error handler in src/middleware/errorHandler.js.
 - Rate limiting, mongo sanitize, and xss-clean enabled.
 - Seed script: `node database/seeds.js`.


