# Virtualized Social Media Feed (React + Docker)

This project is a **React-based virtualized social media feed** designed to efficiently render large lists of posts using **virtualization**, powered by **React Window**, and backed by a mock API using **json-server**. Everything runs smoothly inside **Docker containers**, so setup is simple and consistent across systems.

---

## What This Project Does (In Simple Words)

- Displays a list of social media posts (title + body)
- Uses **virtual scrolling** so performance stays fast even with many posts
- Fetches data from a mock REST API (`json-server`)
- Runs **React app + API together using Docker Compose**
- Clean separation of frontend and backend services

---

## Tech Stack

### Frontend
-  React (Vite)
-  react-window (for virtualization)
-  Axios (API calls)
-  Tailwind CSS (styling)

### Backend (Mock API)
-  json-server
-  db.json (posts, users, comments)

### DevOps
-  Docker
-  Docker Compose

---

## Project Structure

```
virtualized-social-feed/
├── app/                     # React (Vite) app
│   ├── src/
│   │   ├── api/axios.js     # Axios instance
│   │   ├── App.jsx          # Main UI with virtualized list
│   │   └── main.jsx
│   └── Dockerfile
│
├── api/
│   └── db.json              # Mock data for json-server
│
├── docker-compose.yml
└── README.md
```

---

## How to Run the Project

### 1️. Prerequisites
Make sure you have:
- Docker
- Docker Compose

Check with:
```bash
docker --version
docker-compose --version
```

---

### 2️. Clean Start (Recommended)
```bash
docker-compose down -v
docker system prune -f
```

---

### 3️. Build Images
```bash
docker-compose build --no-cache
```

---

### 4️. Start the App
```bash
docker-compose up
```

---

## Access the App

- **React App:** http://localhost:5173  
- **API (json-server):**
  - http://localhost:80/posts
  - http://localhost:80/users
  - http://localhost:80/comments

---

## Verification Commands

Check API:
```bash
curl http://localhost:80/posts
```

Check API from React container:
```bash
docker exec -it react-app sh
curl http://json-api/posts
exit
```

Check environment variables:
```bash
docker exec -it react-app printenv | grep VITE
```

---

## Key Concept: Virtualization

Instead of rendering **all posts at once**, we render only what’s visible on screen using `react-window`:

```jsx
<FixedSizeList
  height={600}
  itemCount={posts.length}
  itemSize={120}
  width="100%"
>
  {Row}
</FixedSizeList>
```

This keeps the app **fast and memory-efficient**.

---

## ✅ Current Status

- ✅ Docker setup working
- ✅ API reachable
- ✅ React app rendering
- ✅ Virtualized list functional

---
