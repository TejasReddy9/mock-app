const mongoose = require('mongoose');
const { config } = require('./env');
const { logger } = require('./logger');

const connectDB = async () => {
  try {
    const connStr = config.mongo.uri
      .replace('<user>', encodeURIComponent(config.mongo.user))
      .replace('<password>', encodeURIComponent(config.mongo.pwd));

    await mongoose.connect(connStr);
    logger.info(`MongoDB connected successfully to ${config.mongo.uri}`);
  } catch (err) {
    logger.error('❌ MongoDB connection failed:', err);
    process.exit(1);
  }
};

module.exports = { connectDB };
