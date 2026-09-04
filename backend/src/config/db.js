const mongoose = require('mongoose');

// Disable buffering so queries fail/fallback instantly if DB is disconnected
mongoose.set('bufferCommands', false);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skillbridge_ai', {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[Database Warning] Could not connect to MongoDB instance (${error.message}).`);
    console.warn(`[Database Warning] Starting API server with memory cache fallback mode enabled.`);
  }
};

module.exports = connectDB;
