# Enterprise Task Management System

A full-stack enterprise task management system built with React, TypeScript, Node.js, Express, MongoDB, JWT authentication, Socket.io, Redis, and Docker.

## Features

- Login / Register
- Role-based access control (Admin, Manager, Employee)
- Kanban board for tasks
- File upload support
- Comments on tasks
- Real-time notifications
- Activity logs
- Search and filters
- Dashboard analytics

## Tech Stack

- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express + TypeScript
- Database: MongoDB
- Authentication: JWT
- Real-time: Socket.io
- Cache/Broker: Redis
- Deployment: Docker + Docker Compose

## Getting Started

1. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

2. Start the development stack:
   ```bash
   docker compose up --build
   ```

3. Open the frontend at `http://localhost:5173` and backend at `http://localhost:4000`.

## Structure

- `backend/` - Express API server
- `frontend/` - React client application

## Notes

- Use the seeded admin account or create a new user through registration.
- The backend publishes notifications and task events using Socket.io and Redis.
