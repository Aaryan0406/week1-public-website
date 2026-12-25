# Week 1 — Public Stories Website

Angular public website + Express/Node API + MongoDB (Mongoose).

## Included
- Angular standalone application with responsive shared header/footer.
- Public Story Feed and Story Detail routes.
- Angular API service and an auth integration adapter.
- Express REST API: `GET /api/stories` and `GET /api/stories/:id`.
- MongoDB Story model, seed script, validation, error handling.
- Both public GET endpoints are intentionally unauthenticated.

## Requirements
- Node.js 20.19+ or 22.12+
- MongoDB local instance or MongoDB Atlas connection string

## 1. Start backend
```bash
cd server
cp .env.example .env
# Set MONGODB_URI in .env
npm install
npm run seed
npm run dev
```
API: http://localhost:5000
Health: http://localhost:5000/api/health

## 2. Start Angular frontend
Open another terminal:
```bash
cd client
npm install
npm start
```
Website: http://localhost:4200

The frontend API base URL is in `client/src/environments/environment.ts`.

## API
- `GET /api/stories?page=1&limit=9&search=keyword`
  Returns published stories, newest first, with pagination metadata.
- `GET /api/stories/:id`
  Returns one published story or 404.
- `GET /api/health`
  Backend status.

Example story fields: `title`, `slug`, `summary`, `content`, `coverImage`, `authorName`, `publishedAt`, `isPublished`.

## Mentor-built shared login/services
The task says to connect the mentor's existing login/shared services and not rebuild them. Since those files and their API contract were not supplied, this project deliberately provides `MentorAuthAdapter` as a small integration seam. It does not implement login, token creation, or token storage. Once the mentor's service is provided, import/inject it inside the adapter and delegate to its existing methods. Public story pages do not call the adapter and do not require login.

## Notes
- Seed script is safe to rerun only as a reset of the sample `stories` collection: it deletes existing stories before inserting examples. Review `server/src/seed.js` before running against any non-demo database.
- Replace the demo image URLs and sample content before production.
