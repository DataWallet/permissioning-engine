import winston from 'winston';

const {format} = winston;

const cliFormatter = format.combine(
  format.colorize(),
  format.printf(
    ({
      timestamp,
      level,
      message,
      stack,
      metadata: {correlationId, serviceName, topic, userId},
    }) => {
      const stackStr = stack ? `\n${stack}` : '';
      return `${timestamp} [${serviceName}] [${topic}] [${correlationId}] [${userId}] ${level}: ${message}${stackStr}`;
    },
  ),
);

const busLoggingMiddlewareFactory = (
  {serviceName, topic},
  _unused,
  prevMiddlewares = {},
) => {
  return ({correlationId, body: {userId}}) => {
    return {
      ...prevMiddlewares,
      log: winston.createLogger({
        level: process.env.LOG_LEVEL || 'info',
        format: format.combine(
          format.splat(),
          format.metadata(),
          format.timestamp(),
          format.errors({stack: true}),
          cliFormatter,
        ),
        defaultMeta: {
          correlationId,
          serviceName,
          topic,
          userId,
        },
        transports: [new winston.transports.Console()],
      }),
    };
  };
};

export default busLoggingMiddlewareFactory;
