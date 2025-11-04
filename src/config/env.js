const path = require('path');
const dotenv = require('dotenv');

// Tell dotenv exactly where the .env file is (inside src/)
dotenv.config({ path: path.join(__dirname, '../.env') });

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3023,
  host: process.env.HOST || 'localhost',
  mongo: {
    uri: process.env.MONGO_URI,
    user: process.env.MONGO_USER,
    pwd: process.env.MONGO_PWD,
  },
  allowed_ip: process.env.ALLOWED_IP || '127.0.0.1',
};

module.exports = { config };
