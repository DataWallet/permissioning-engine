export default {
  host: process.env.ACTIVE_MQ_HOST || 'localhost',
  port: +process.env.ACTIVE_MQ_PORT || 5672,
  username: process.env.ACTIVE_MQ_USERNAME || 'admin',
  password: process.env.ACTIVE_MQ_PASSWORD || 'admin',
};