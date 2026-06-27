const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
require('dotenv').config();

// Import MVC components
const { initializeDatabase, closeDatabase } = require('./config/database');
const errorHandler = require('./middleware/errorHandler');
const corsConfig = require('./middleware/corsConfig');
const dishRoutes = require('./routes/dishes');
const uploadRoutes = require('./routes/upload');

// Initialize Express and HTTP server
const app = express();
const server = http.createServer(app);

// Configure Socket.io
const io = socketIo(server, {
  cors: {
    origin: (origin, callback) => {
      const allowedOrigins = [
        'http://localhost:3000',
        'http://localhost:3001',
        'http://192.168.0.104:3000',
        'http://192.168.0.104:3001',
        process.env.CLIENT_URL
      ].filter(Boolean);

      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
  }
});

// ============================================
// MIDDLEWARE SETUP
// ============================================

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware
app.use(cors(corsConfig));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.path}`);
  next();
});

// ============================================
// DATABASE INITIALIZATION (Async)
// ============================================

// Initialize database before starting server
(async () => {
  try {
    await initializeDatabase();
  } catch (err) {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  }
})();

// ============================================
// API ROUTES
// ============================================

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Image upload routes
app.use('/api/upload', uploadRoutes);

// Dish management routes
app.use('/api/dishes', dishRoutes(io));

// ============================================
// WEBSOCKET CONFIGURATION
// ============================================

io.on('connection', (socket) => {
  console.log(`✅ Client connected: ${socket.id}`);

  // Send welcome message to new client
  socket.emit('connected', {
    message: 'Connected to real-time server',
    socketId: socket.id
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log(`❌ Client disconnected: ${socket.id}`);
  });

  // Handle custom events
  socket.on('requestUpdate', async () => {
    console.log(`📤 Update requested by ${socket.id}`);
  });
});

// ============================================
// ERROR HANDLING
// ============================================

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.path
  });
});

// Global error handler
app.use(errorHandler);

// ============================================
// SERVER STARTUP
// ============================================

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log('');
  console.log('╔════════════════════════════════════════╗');
  console.log('║  🍽️  DISH MANAGEMENT SERVER STARTED  ║');
  console.log('╠════════════════════════════════════════╣');
  console.log(`║  🌐 Server: http://localhost:${PORT}` + ' '.repeat(13 - PORT.toString().length) + '║');
  console.log(`║  🔌 WebSocket: ws://localhost:${PORT}` + ' '.repeat(15 - PORT.toString().length) + '║');
  console.log('║  📁 Database: MongoDB                  ║');
  console.log('║  🏗️  Architecture: MVC                  ║');
  console.log('╚════════════════════════════════════════╝');
  console.log('');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n⏹️  Shutting down server gracefully...');
  server.close(() => {
    closeDatabase();
    console.log('Server closed');
    process.exit(0);
  });
});
