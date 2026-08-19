import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import { setupSocketHandlers } from './sockets/socketHandler.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
  }
});

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/ai', aiRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'ZenSprint Enterprise API Server',
    version: '2.0.0',
    mode: process.env.MONGODB_URI ? 'MongoDB Atlas' : 'In-Memory High-Performance Fallback',
    timestamp: new Date().toISOString()
  });
});

// Setup Sockets
setupSocketHandlers(io);

// Optional MongoDB Atlas connection with automatic fallback to Memory DB
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI)
    .then(() => console.log('🟢 Connected to MongoDB Atlas Database'))
    .catch((err) => console.log('⚠️ MongoDB Atlas connection error, continuing with Memory Store:', err.message));
} else {
  console.log('⚡ Running with ZenSprint In-Memory Database Store (Zero configuration required)');
}

server.listen(PORT, () => {
  console.log(`🚀 ZenSprint Backend Server running on http://localhost:${PORT}`);
});
