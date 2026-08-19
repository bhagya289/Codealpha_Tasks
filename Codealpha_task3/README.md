# ZenSprint – AI Powered Enterprise Project Management Platform

ZenSprint is a modern SaaS Project Management Platform inspired by Linear, Notion, Jira, ClickUp, and Asana. It features a modern Aurora aesthetic, Glassmorphism design system, real-time collaboration via Socket.io, drag-and-drop Kanban boards, Chart.js analytics, built-in Pomodoro/Habit productivity tools, collaborative Whiteboard, and Gemini AI task generation.

---

## 🚀 Key Features

- **Aurora SaaS Aesthetics**: Glassmorphism cards, animated background mesh, smooth Framer Motion micro-interactions, dark/light mode toggle, custom accent palette picker.
- **AI Copilot Assistant**: Auto-generate task titles, descriptions, subtask checklists, and estimated deadlines using AI heuristics & Gemini endpoints.
- **60FPS Kanban Board**: Multi-column drag-and-drop status board (Todo, In Progress, Review, Testing, Completed) with progress counters, priority badges, and checklist auto-save.
- **Real-Time WebSockets**: Socket.io engine for live task shifts, user presence, live typing status, and notification broadcasts.
- **Analytics & Velocity**: Chart.js graphs including Line velocity trend, Task status Doughnut chart, and Team Performance Bar charts.
- **Productivity Suite**: Pomodoro focus timer with sound alerts, habit streak counter, XP rewards, achievement badges, sticky notes, and drawing whiteboard.
- **Command Palette (Ctrl + K)**: Spotlight keyboard navigation across projects, tasks, and settings views.

---

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Lucide React Icons, Chart.js, React ChartJS 2, Canvas Confetti.
- **Backend**: Node.js, Express.js, Socket.io, JWT Authentication, bcrypt Password Hashing.
- **Database**: MongoDB Atlas support with automated high-performance in-memory fallback store.

---

## 💻 Quick Start & Running Locally

### 1. Start Backend Server
```bash
cd server
npm install
npm run dev
```
The Express server will start on `http://localhost:5000`.

### 2. Start Frontend Client
```bash
cd client
npm install
npm run dev
```
The React Vite app will run on `http://localhost:3000`.
