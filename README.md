# COMP.CS.510 Advanced Web Development – Back End
# Group Project – Spring 2026

# NPW - EmotePulse Live
**Feel the Moment - See It Live**

<img src="frontend/src/assets/logo.png" alt="Emote Pulse Logo" width="150"/>

A modern, container-based realtime analytics pipeline that ingests randomly generated emote events, detects "significant moments" (single emote dominates a minute), and pushes them to a live Vue 3 dashboard via WebSockets. Built with Node.js microservices, RabbitMQ for async messaging, Docker for containerization, and a Vue 3 + Chart.js frontend.

## Group Members

- Navindu Dulnath Amerasinghe
- Parami Dahanakamudiyanselage
- Wethmi Chandrasena

## Project Overview

![Project Architecture](frontend/src/assets/proj.png)

Emote Pulse is a real-time analytics dashboard that captures and visualizes live emote activity from a stream of events. The system processes a continuous flow of emote data, identifies trending moments, and displays them in an interactive web interface with real-time charts and statistics.

**Key Features:**
- Real-time emote event ingestion and processing
- Automatic detection of significant moments (emote dominance)
- Live dashboard with charts and statistics
- WebSocket-based push notifications
- RESTful API for settings and analytics data
- Fully containerized with Docker and Docker Compose

## Quick start

```bash
docker compose up --build
```

Then open:

- **Dashboard**: http://localhost:8080
- **RabbitMQ Management UI**: http://localhost:15672  (user `guest` / pass `guest`)

Stop with `Ctrl+C` and clean up with:

```bash
docker compose down
```

## Technology Stack

### Backend Services

- **Node.js** (v20-alpine) — Runtime for all server services
- **Express.js** — Web framework for Server B REST API
- **ws** — WebSocket server library for Server A real-time push
- **amqplib** — AMQP client for RabbitMQ message consumption and publishing

### Message Broker

- **RabbitMQ** (v3.13-management-alpine) — AMQP message broker with built-in management UI for development debugging

### Frontend

- **Vue 3** — Progressive JavaScript framework with Composition API for reactive UI components
- **Vite** — Fast build tool and dev server with hot-module replacement
- **Chart.js** — JavaScript charting library for real-time bar and line charts
- **Fetch API & WebSocket API** — Browser native APIs for backend communication

### Container & Orchestration

- **Docker** — Service containerization and environment isolation
- **Docker Compose** — Multi-container orchestration and networking
- **Nginx** (alpine) — Lightweight reverse proxy and static file server for the frontend SPA

### Testing & Development

- **Vitest** — Fast unit test runner for Vue 3 components
- **Vue Test Utils** — Official testing utility for Vue components
- **Jest** — JavaScript testing framework for Node.js services
- **supertest** — HTTP assertion library for Server B API testing
- **jsdom** — DOM implementation for frontend component testing

## Project Structure

```
npw/
├── frontend/                  # Vue 3 SPA served by Nginx
│   ├── src/
│   │   ├── components/        # Reusable Vue components
│   │   ├── composables/       # Vue 3 composition functions
│   │   ├── App.vue
│   │   └── main.js
│   ├── tests/                 # Vitest unit tests
│   ├── vite.config.js
│   ├── nginx.conf
│   └── Dockerfile
│
├── server-a/                  # WebSocket server
│   ├── src/
│   │   ├── websocket.js       # WS server setup
│   │   ├── rabbitmq.js        # RabbitMQ consumers
│   │   └── config.js
│   ├── index.js
│   └── Dockerfile
│
├── server-b/                  # REST API & analytics
│   ├── src/
│   │   ├── app.js             # Express app with CORS
│   │   ├── routes.js          # /stats, /settings endpoints
│   │   ├── analytics.js       # Business logic
│   │   ├── rabbitmq.js        # RabbitMQ consumer
│   │   └── config.js
│   ├── tests/                 # Jest unit tests
│   ├── index.js
│   └── Dockerfile
│
├── generator/                 # Emote event generator
│   ├── src/
│   │   ├── emotes.js          # Emote selection logic
│   │   ├── rabbitmq.js        # RabbitMQ publisher
│   │   └── config.js
│   ├── tests/                 # Jest unit tests
│   ├── index.js
│   └── Dockerfile
│
├── docker-compose.yml         # Service orchestration
└── README.md

```

## Architecture

```
 generator ──► [raw-emote-data] ──► server-b ──► [aggregated-emote-data] ──► server-a ──► WS ──► frontend
                                       │
                                       └── REST /settings ◄── frontend (via Nginx /api/)
```

### Network Isolation

Only the **frontend** (port 8080) and **RabbitMQ management UI** (port 15672) are exposed to the host machine. All inter-service communication happens over the internal Docker network `emote-net`:

- **Server A** — Port 3000 (WebSocket, internal only)
- **Server B** — Port 4000 (REST API, internal only)
- **RabbitMQ** — Port 5672 (AMQP, internal only)

### Proxy Routing

Nginx acts as the reverse proxy and routes frontend requests to backend services:

- `GET /` → Frontend static assets (Vue SPA)
- `GET /ws/*` → Server A (WebSocket upgrade)
- `GET /api/*` → Server B (REST endpoints)

## Development

### Running Tests

```bash
# Frontend tests (Vitest)
cd frontend
npm test

# Server B tests (Jest)
cd server-b
npm test

# Generator tests (Jest)
cd generator
npm test
```

### Environment Variables

All configuration is injected via Docker Compose environment variables:

- `RABBIT_URL` — RabbitMQ connection string
- `PORT` — Service port (3000 for Server A, 4000 for Server B)
- `TICK_MS` — Emote generation interval (default 1000ms)

## Documentation

- [Project Technical Report](./PROJECT_REPORT.md) — Full technical report and architecture details
- [Final Design Document](./Final_Design_document_NPW.pdf) — UI/UX design and design rationale
