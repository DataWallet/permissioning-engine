/* eslint-disable import/no-extraneous-dependencies */
const merge = require('webpack-merge');
const path = require('path');
const TerserJSPlugin = require('terser-webpack-plugin');
const common = require('./webpack.common');

module.exports = merge(common, {
  mode: 'production',
  devtool: 'source-map',
  entry: {
    'permissioning-engine-sdk': './index.js',
    'permissioning-engine-sdk.min': './index.js',
  },
  context: path.resolve(__dirname, 'lib'),
  optimization: {
    minimize: true,
    minimizer: [
      new TerserJSPlugin({
        include: /\.min\.js$/,
      }),
    ],
  },
  output: {
    filename: '[name].js',
    path: path.resolve(__dirname, 'dist'),
    library: '_dwSDK',
    libraryTarget: 'umd',
  },
});
