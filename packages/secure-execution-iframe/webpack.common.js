/* eslint-disable import/no-extraneous-dependencies */
const {EnvironmentPlugin} = require('webpack');
const merge = require('webpack-merge');
const path = require('path');
const common = require('../../webpack.common');

require('dotenv').config({
  path: path.resolve(__dirname, '.env'),
});

module.exports = merge(common, {
  name: 'secure-execution-iframe',
  plugins: [new EnvironmentPlugin(['IP_INFO_TOKEN'])],
});
