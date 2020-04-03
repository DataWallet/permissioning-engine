/* eslint-disable import/no-extraneous-dependencies */
const {EnvironmentPlugin} = require('webpack');
const merge = require('webpack-merge');
const path = require('path');
const common = require('../../webpack.common');

require('dotenv').config({
  path: path.resolve(__dirname, '.env'),
});

module.exports = merge(common, {
  name: 'no-account-app',
  plugins: [new EnvironmentPlugin(['RECAPTCHA_SITE_KEY'])],
});
