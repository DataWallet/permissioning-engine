import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'debug',
  name: 'dashboard-server',
});

export default logger;
