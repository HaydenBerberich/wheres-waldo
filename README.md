# Where's Waldo

A full-stack Where's Waldo game built with React, Vite, Express, PostgreSQL, and Prisma. Find all five characters in the image as quickly as possible, then submit your time to the leaderboard.

## Features

- Interactive, responsive image with a click-to-select target marker.
- Character selection and server-side guess validation.
- Per-game progress tracking.
- Completion time calculated by the backend and stored in milliseconds.
- Top-five leaderboard, sorted by fastest completion time.

## Tech Stack

**Frontend**
- React
- Vite
- CSS Modules

**Backend**
- Node.js
- Express
- Prisma ORM
- PostgreSQL

## Project Structure

```text
wheres-waldo/
├── backend/
│   ├── controllers/
│   ├── lib/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── routes/
│   ├── app.js
│   └── package.json
└── frontend/
    ├── public/
    │   └── images/
    ├── src/
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js and npm
- PostgreSQL database

### 1. Clone the repository

```bash
git clone https://github.com/HaydenBerberich/wheres-waldo.git
cd wheres-waldo
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory and add your PostgreSQL connection string:

```env
DATABASE_URL="your-postgresql-connection-string"
```

Generate Prisma Client and apply the development migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

Start the API:

```bash
npm start
```

The API runs on `http://localhost:3000` by default.

**Database setup:** The game expects five character records to exist in the `Character` table. Add the character names and their target coordinates to your database before playing. The coordinates are stored as percentages of the game image (0–100).

### 3. Set up the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite will print the local development URL, typically `http://localhost:5173`.

The frontend currently points to the deployed API at `https://wheres-waldo-qlwz.onrender.com`. To run the full application locally, update the API URLs in `frontend/src/App.jsx` to use `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/games` | Create a new game |
| `POST` | `/games/:gameId/guess` | Submit a character guess using image coordinates and a character ID |
| `GET` | `/characters` | Retrieve the characters |
| `GET` | `/scores` | Retrieve the five fastest scores |
| `POST` | `/scores/:gameId` | Submit a player's name and save the completed game's score |

### Guess request body

```json
{
  "x": 42.5,
  "y": 61.2,
  "characterId": 1
}
```

The `x` and `y` values are percentages relative to the displayed image.

### Score request body

```json
{
  "name": "Player"
}
```

The backend calculates the elapsed time from the game's start and completion timestamps. Scores are stored in milliseconds and the leaderboard orders them from shortest to longest time.

## Deployment

The backend is deployed as a Render Web Service. Its production database connection must be configured with the `DATABASE_URL` environment variable.

For production deployments, generate Prisma Client and apply committed migrations:

```bash
npx prisma generate
npx prisma migrate deploy
```

The frontend can be deployed as a static Vite site. Configure its API requests to use the deployed backend URL, and make sure the backend's CORS configuration allows the frontend's origin.

## License

No license has been specified for this project.
