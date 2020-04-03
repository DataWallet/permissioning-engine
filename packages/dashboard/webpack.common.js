/* eslint-disable import/no-extraneous-dependencies */
const {EnvironmentPlugin} = require('webpack');
const merge = require('webpack-merge');
const path = require('path');
const common = require('../../webpack.common');

require('dotenv').config({
  path: path.resolve(__dirname, '.env'),
});

module.exports = merge(common, {
  name: 'dashboard',
  plugins: [
    new EnvironmentPlugin([
      'STRIPE_PLAN_ID_ESSENTIALS_MONTHLY',
      'STRIPE_PLAN_ID_ESSENTIALS_YEARLY',
      'STRIPE_PLAN_ID_PROFESSIONAL_MONTHLY',
      'STRIPE_PLAN_ID_PROFESSIONAL_YEARLY',
      'PLAID_PUBLIC_KEY',
      'STRIPE_PUBLIC_KEY',
    ]),
  ],
});
