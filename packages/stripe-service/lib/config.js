import {resolve, join} from 'path';
import dotenv from 'dotenv';
import Stripe from 'stripe';
import {Client as PlaidClient, environments} from 'plaid';
import {isProduction, isLive, isCI} from '@datawallet/constants/environment';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});

const {DASHBOARD_FRONT_END_URL} = require('@datawallet/constants/urls'); // eslint-disable-line

// eslint-disable-next-line import/prefer-default-export
export const server = {
  port: +process.env.PORT || 5003,
  frontendURL: DASHBOARD_FRONT_END_URL,
};

export const stripe = new Stripe(
  isCI ? '[redacted]' : process.env.STRIPE_SECRET_KEY,
  {
    apiVersion: '2020-03-02',
    protocol: 'https',
  },
);

export const TIERS = {
  ESSENTIALS_MONTHLY: 'test_monthly', // process.env.STRIPE_PLAN_ID_ESSENTIALS_MONTHLY,
  ESSENTIALS_YEARLY: 'test_yearly', // process.env.STRIPE_PLAN_ID_ESSENTIALS_YEARLY,
  PROFESSIONAL_MONTHLY: 'test-t2_yearly', // process.env.STRIPE_PLAN_ID_PROFESSIONAL_MONTHLY,
  PROFESSIONAL_YEARLY: 'test-t2_yearly', // process.env.STRIPE_PLAN_ID_PROFESSIONAL_YEARLY,
};

export const planIds = {
  tierOne: TIERS.ESSENTIALS_YEARLY,
};

export const postgresSchema = 'stripe_service.';

export const plaid = new PlaidClient(
  isCI ? '[redacted]' : process.env.PLAID_CLIENT_ID,
  isCI ? '[redacted]' : process.env.PLAID_SECRET,
  isCI ? '[redacted]' : process.env.PLAID_PUBLIC_KEY,
  // TODO: replace with environements.production
  // when we applied and got confirmation
  // development are REAL banksbut limited to 100 users
  // so we should be fine for a while
  isProduction // eslint-disable-line
    ? environments.development
    : isLive
    ? environments.sandbox
    : environments.sandbox,
);

export const slackErrorUrl = process.env.SLACK_ERROR_URL;
