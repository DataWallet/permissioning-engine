import {resolve, join} from 'path';
import dotenv from 'dotenv';
import stripeFactory from 'stripe';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});

const {DASHBOARD_FRONT_END_URL} = require('@datawallet/constants/urls'); // eslint-disable-line

// eslint-disable-next-line import/prefer-default-export
export const server = {
  port: +process.env.PORT || 5003,
  frontendURL: DASHBOARD_FRONT_END_URL,
};

export const stripe = stripeFactory(process.env.STRIPE_SECRET_KEY);

export const planIds = {
  tierOne: process.env.TIER_ONE_PLAN_ID || 'basic_monthly',
};

export const postgresSchema = 'stripe_service.';
