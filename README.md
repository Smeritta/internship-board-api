# Internship Board API

REST API for managing internship listings using Node.js, Express and SQLite.

## Live Demo
- URL: Not deployed yet
- Two-minute walkthrough: Not available yet

## Run it on your computer

Requirements:
- Node.js 22.13 or newer

Install dependencies:

```bash
npm install
```

Seed the database:

```bash
npm run seed
```

Start the server:

```bash
npm start
```

Server URL:
http://localhost:3000

API endpoints:
- GET /api/health
- GET /api/internships
- GET /api/internships/:id
- POST /api/internships
- PATCH /api/internships/:id
- DELETE /api/internships/:id

## Tests

Run tests:

```bash
npm test
```

Test summary:
- Total tests: 13
- Passed: 13
- Failed: 0
- Skipped: 0

## Screenshots

Screenshots of mobile (360px), tablet (768px) and desktop layouts can be added after verification.

## Decisions and Limits

- Used Express.js to build REST API endpoints.
- Used SQLite for storing internship information.
- Used validation to prevent invalid data.
- Implemented filtering by domain, mode and search query.
- Added pagination for internship listings.
- Implemented create, read, update and delete operations.
- Added error handling for invalid requests and duplicate IDs.

Future improvements:
- Deploy the API online.
- Add authentication and authorization.
- Improve API documentation.
- Add more automated tests.
