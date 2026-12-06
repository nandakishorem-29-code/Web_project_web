# CampusFind — Campus Lost and Found Portal

Beginner-friendly individual Web Technology project using HTML, CSS, JavaScript, Node.js, Express, MongoDB and Postman.

## Features
- Responsive home page and recent listings
- Register, login, logout and protected access
- Report lost/found items with optional image
- Search by keyword and filter by category, location and type
- **Additional feature: date sorting (newest / oldest)**
- Submit claims and see claim status
- User dashboard for personal reports and claims
- Admin dashboard, basic statistics, item status management and claim approval/rejection
- 10 sample item records

## Install and run on Windows
1. Install Node.js LTS and MongoDB Community Server.
2. Open this folder in VS Code.
3. Start MongoDB Community Server.
4. Open terminal in this folder and run `npm install`.
5. Copy `.env.example` to a new file named `.env`.
6. Run `npm run seed` to create the admin and 10 sample items.
7. Run `npm start`.
8. Open `http://localhost:3000`.

## Default local admin login
Email: `admin@campus.edu`  
Password: `Admin123!`

Change these values in `.env` before running the seed script if desired. Do not use the default password publicly.

## Postman
Import `postman/CampusFind_API.postman_collection.json`. Set `baseUrl` to `http://localhost:3000`. Login first for protected requests. Postman should retain the session cookie. Copy an item `_id` from GET `/api/items` into the `itemId` variable before testing claims and updates. Save screenshots of requests and responses for your project report.

The collection contains 10 requests covering registration, login, invalid login, item retrieval/search, unauthorized access, item creation, claim submission, item update and admin statistics.

## Database
Database: `campus_lost_found`. MongoDB creates collections when data is inserted: users, items, claims and sessions. The seed script resets the items collection and inserts 10 sample records.

## Deployment notes
This project is configured for local MongoDB Community Server. For cloud hosting, configure a MongoDB database reachable by the server and set `MONGO_URI`, `SESSION_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` as environment variables. Do not upload `.env` to GitHub. Uploaded images are stored in `uploads/`; configure persistent disk storage or an approved image host when deploying to a host with an ephemeral filesystem.

This is a learning project. For a real production service, add HTTPS, secure cookie settings, stronger validation and a production-ready session/security configuration.

## Folder structure
- `public/` — HTML, CSS and browser JavaScript
- `routes/` — Express API routes
- `models/` — MongoDB schemas
- `middleware/` — login/admin checks
- `uploads/` — uploaded images
- `postman/` — API test collection
- `server.js` — starts Express and connects the database
- `seed.js` — creates admin and sample records

## Main API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current user |
| GET | `/api/items` | Retrieve/search/filter items |
| POST | `/api/items` | Create report (login required) |
| PUT | `/api/items/:id` | Update own item/admin |
| DELETE | `/api/items/:id` | Delete own item/admin |
| POST | `/api/claims` | Submit claim |
| GET | `/api/claims/mine` | View own claims |
| GET | `/api/claims/admin/all` | Admin view of claims |
| PUT | `/api/claims/:id/status` | Approve/reject claim |
| GET | `/api/dashboard` | User dashboard |
| GET | `/api/admin/stats` | Admin statistics |

## Before submission checklist
- [ ] Run locally and test each page.
- [ ] Register a normal student account and test report/claim flows.
- [ ] Run the Postman collection and save evidence screenshots.
- [ ] Push the source to your own GitHub repository.
- [ ] Deploy and test the live URL.
- [ ] Prepare the report using the prescribed Sai University format.
- [ ] Understand the code for your individual viva.
- [ ] Disclose AI assistance as required by your instructor.
