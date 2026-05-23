import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Import Routes
import authRoutes from './routes/auth.js';
import donationRoutes from './routes/donations.js';
import requestRoutes from './routes/requests.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables silently to avoid noisy injector logs from dotenv
dotenv.config({ path: path.resolve(__dirname, '.env'), quiet: true, debug: false });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/requests', requestRoutes);

app.get('/', (req, res) => {
  res.send('StudyBridge API is running...');
});

// Database Connection + Robust start + graceful shutdown
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studybridge';
const MAX_CONNECT_RETRIES = Number(process.env.MAX_CONNECT_RETRIES) || 10;
const INITIAL_RETRY_DELAY_MS = Number(process.env.INITIAL_RETRY_DELAY_MS) || 2000;

let serverInstance = null;

const wait = (ms) => new Promise((res) => setTimeout(res, ms));

const connectWithRetry = async () => {
  let attempt = 0;
  while (attempt < MAX_CONNECT_RETRIES) {
    try {
      console.log(`Connecting to MongoDB at ${MONGO_URI} (attempt ${attempt + 1})`);
      await mongoose.connect(MONGO_URI, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 10000
      });
      console.log('MongoDB connected successfully');
      return;
    } catch (err) {
      attempt += 1;
      const delay = INITIAL_RETRY_DELAY_MS * attempt;
      console.error(`MongoDB connection attempt ${attempt} failed:`, err.message);
      if (attempt >= MAX_CONNECT_RETRIES) {
        console.error('Max MongoDB connection attempts reached. Exiting.');
        process.exit(1);
      }
      console.log(`Retrying in ${delay}ms...`);
      // eslint-disable-next-line no-await-in-loop
      await wait(delay);
    }
  }
};

const startServer = async () => {
  await connectWithRetry();

  serverInstance = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

  // React to unexpected mongoose disconnects by attempting reconnects
  mongoose.connection.on('disconnected', () => {
    console.error('MongoDB disconnected — attempting to reconnect');
    connectWithRetry().catch((e) => console.error('Reconnect failed:', e));
  });
};

const gracefulShutdown = async (signal) => {
  try {
    console.log(`Received ${signal}. Shutting down gracefully...`);
    if (serverInstance) {
      serverInstance.close(() => console.log('HTTP server closed'));
    }
    await mongoose.disconnect();
    console.log('MongoDB connection closed');
    process.exit(0);
  } catch (err) {
    console.error('Error during graceful shutdown:', err);
    process.exit(1);
  }
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  // It's safer to exit after an uncaught exception
  process.exit(1);
});

startServer();
