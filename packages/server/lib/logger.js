import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'debug',
  name: 'permissioning-server',
});

export default logger;
