if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config(); // eslint-disable-line
}

export const redis = {
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT) || 6379,
};

export const cosmosRestUrl =
  process.env.COSMOS_REST_URL || 'http://localhost:1317';

export const port = Number(process.env.PORT) || 5000;

export const url = {
  backend: process.env.BACKEND_URL,
  frontend: process.env.FRONTEND_URL,
  dummyCompany: process.env.DUMMY_COMPANY_URL,
};

export const email = {
  url: process.env.AWS_SES_URL,
  user: process.env.AWS_SES_USER,
  password: process.env.AWS_SES_PASSWORD,
  support: 'support@datawallet.com',
  default: 'accounts@datawallet.com',
  devs: 'dev@datawallet.com',
};

export const twilio = {
  sid: process.env.TWILIO_SID,
  token: process.env.TWILIO_TOKEN,
  number: process.env.TWILIO_NUMBER,
};
