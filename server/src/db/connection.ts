import mongoose from 'mongoose';
import { config } from '../config/env.js';
import { logger } from '../config/logger.js';

export const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(config.mongo.uri);
    logger.info(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    logger.error(`❌ MongoDB Connection Error: ${error}`);
    process.exit(1);
  }
};

mongoose.connection.on('disconnected', () => {
  logger.warn('⚠️  MongoDB Disconnected');
});

mongoose.connection.on('error', (error) => {
  logger.error(`❌ MongoDB Error: ${error}`);
});
