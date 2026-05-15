import http from 'http';
import { createApp } from './app.js';
import { config } from './config/env.js';
import { logger } from './config/logger.js';
import { connectDB } from './db/connection.js';
import { initializeSocket } from './socket/index.js';

const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Create Express app
    const app = createApp();

    // Create HTTP server
    const httpServer = http.createServer(app);

    // Initialize Socket.io
    initializeSocket(httpServer);
    logger.info('✅ Socket.io initialized');

    // Start server
    httpServer.listen(config.port, () => {
      logger.info(`🚀 Server running on port ${config.port} in ${config.nodeEnv} mode`);
      logger.info(`📡 API available at http://localhost:${config.port}/api/v1`);
      logger.info(`🔌 Socket.io ready for connections`);
    });

    // Graceful shutdown
    const gracefulShutdown = () => {
      logger.info('🛑 Shutting down gracefully...');
      httpServer.close(() => {
        logger.info('✅ Server closed');
        process.exit(0);
      });
    };

    process.on('SIGTERM', gracefulShutdown);
    process.on('SIGINT', gracefulShutdown);
  } catch (error) {
    logger.error(`❌ Failed to start server: ${error}`);
    process.exit(1);
  }
};

startServer();
