# 🎮 Game Backend

A Node.js backend system for managing game sessions and participants, built with Prisma ORM and PostgreSQL, fully containerized with Docker.

## 🛠️ Tech Stack

- **Runtime:** Node.js 18
- **ORM:** Prisma 5
- **Database:** PostgreSQL 15
- **Containerization:** Docker & Docker Compose

## 📁 Project Structure

```
game-backend/
├── prisma/
│   ├── schema.prisma        # Data models and relations
│   └── migrations/          # Database migrations
├── src/
│   ├── game.service.js      # Business logic (joinGame)
│   └── main.js              # Entry point
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## 🗄️ Data Models

- **User** — A system user
- **Game** — A game entity with status (`Waiting`, `Live`, `Ended`)
- **GameParticipant** — Join table managing participants, their role (`Player`, `Observer`), and score

## ⚙️ Business Logic

The `joinGame(userId, gameId)` function:
- Verifies the game exists and has status `Waiting`
- Verifies the user is not already registered to the game
- Registers the user as a `Player`
- Throws clear errors if the game is `Live` or the user is already registered

## 🚀 Running the Project

> **Prerequisites:** Docker Desktop must be installed and running.

```bash
docker-compose up --build
```

This single command will:
1. Start a PostgreSQL database
2. Run Prisma migrations automatically
3. Execute `main.js` which creates a demo user and game, then calls `joinGame`

### Expected output:
```
app-1  | Connected to database
app-1  | Success: User joined game
```

## 🏗️ Architecture Decisions

- Used `healthcheck` on the DB service to ensure the app waits for the database to be ready before starting
- Migrations run automatically via `prisma migrate deploy` on container startup
- Enums used for `GameStatus` and `ParticipantRole` for type safety
- `@@unique([userId, gameId])` constraint prevents duplicate registrations at the database level