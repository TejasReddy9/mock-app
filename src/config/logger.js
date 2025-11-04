const winston = require('winston');
var morgan = require('morgan');

const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.json()
  //   winston.format.printf(({ level, message, timestamp }) => {
  //     return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
  //   })
);

// create a simple Winston logger compatible with CommonJS projects
const logger = winston.createLogger({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: logFormat,
  transports: [
    new winston.transports.Console({
      stderrLevels: ['error'],
    }),
  ],
});

// const httpLogger = morgan('combined', {
//   stream: {
//     write: (message) => {
//       logger.info(message.trim());
//     },
//   },
// });

const httpLogger = morgan(
  (tokens, req, res) =>
    JSON.stringify({
      method: tokens.method(req, res),
      url: tokens.url(req, res),
      status: Number(tokens.status(req, res)),
      response_time: Number(tokens['response-time'](req, res)),
      user_agent: tokens['user-agent'](req, res),
      remote_addr: tokens['remote-addr'](req, res),
    }),
  {
    stream: {
      write: (message) => {
        // Parse JSON string and merge into Winston log
        const data = JSON.parse(message);
        logger.info('HTTP Request', data);
      },
    },
  }
);

module.exports = { logger, httpLogger };
