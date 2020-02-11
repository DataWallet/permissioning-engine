import {resolve, join} from 'path';
import dotenv from 'dotenv';
import stripeFactory from 'stripe';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});

// eslint-disable-next-line import/prefer-default-export
export const server = {
  port: +process.env.PORT || 5003,
};

export const stripe = stripeFactory(process.env.STRIPE_SECRET_KEY);

export const planIds = {
  tierOne: process.env.TIER_ONE_PLAN_ID || 'plan_Gg9jZYdxgHOya4',
};
