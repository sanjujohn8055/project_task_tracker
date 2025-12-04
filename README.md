# Project & Task Tracker

A full-stack web application for managing projects and tasks with Gantt chart visualization.

## Features

- Project management (create, update, delete)
- Task management with status tracking
- Task dependencies
- Gantt chart timeline visualization
- Responsive design

## Tech Stack

**Frontend:** React, TypeScript, Vite, Tailwind CSS, Zustand  
**Backend:** Node.js, Express, TypeScript, SQLite

## Installation

```bash
npm install
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:3000

## Production Build

```bash
npm run build
npm start
```

## Project Structure

```
├── client/          # React frontend
│   └── src/
│       ├── components/
│       ├── store/
│       └── types/
└── server/          # Express backend
    └── src/
        ├── routes/
        └── db/
```

## API Endpoints

**Projects**
- `GET /api/projects`
- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

**Tasks**
- `GET /api/tasks`
- `GET /api/tasks/project/:projectId`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## License

MIT
