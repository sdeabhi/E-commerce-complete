// src/utils/logger.js
const winston = require('winston');

// Configure the logger
const logger = winston.createLogger({
  level: 'info', // Default log level
  transports: [
    // Log to console
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    // Log to file
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error', // Log only errors to this file
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      )
    }),
    new winston.transports.File({
      filename: 'logs/combined.log',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      )
    })
  ]
});

// Custom logger method for logging the request info (including timestamp)
logger.infoWithTimestamp = (message) => {
  logger.info(`${new Date().toISOString()} - ${message}`);
};

module.exports = logger;
