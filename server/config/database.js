const mongoose = require('mongoose');
require('dotenv').config();

const mongoUri = process.env.MONGODB_URI;

/**
 * Initialize MongoDB Connection using Mongoose
 */
async function initializeDatabase() {
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ Connected to MongoDB successfully');
    console.log('📦 Database: mydatabase');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
}

/**
 * Get database instance (Mongoose connection)
 */
function getDatabase() {
  return mongoose.connection;
}

/**
 * Close database connection
 */
async function closeDatabase() {
  try {
    await mongoose.disconnect();
    console.log('✅ MongoDB connection closed');
  } catch (err) {
    console.error('❌ Error closing MongoDB connection:', err.message);
  }
}

module.exports = {
  initializeDatabase,
  getDatabase,
  closeDatabase,
  mongoose
};
