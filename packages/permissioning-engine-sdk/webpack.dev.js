/* eslint-disable import/no-extraneous-dependencies */
const merge = require('webpack-merge');
const path = require('path');
const common = require('./webpack.common');

const config = merge(common, {
  mode: 'development',
  devtool: 'source-map',
  entry: {
    'permissioning-engine-sdk': './index.js',
    'permissioning-engine-sdk.min': './index.js',
  },
  devServer: {
    historyApiFallback: false,
    hot: true,
    contentBase: './dist',
    publicPath: 'http://localhost:1337/',
  },
  context: path.resolve(__dirname, 'lib'),
  output: {
    publicPath: 'http://localhost:1337/',
    filename: '[name].js',
    path: path.resolve(__dirname, 'dist'),
  },
});

module.exports = config;
