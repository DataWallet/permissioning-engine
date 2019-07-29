export const redis = {
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT) || 6379,
};

export const cosmosRestUrl =
  process.env.COSMOS_REST_URL || 'http://localhost:1317';

export const port = 5000;
