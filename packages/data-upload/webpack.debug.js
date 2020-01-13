/* eslint-disable import/no-extraneous-dependencies */
const HtmlWebPackPlugin = require('html-webpack-plugin');
const merge = require('webpack-merge');
const path = require('path');
const common = require('../../webpack.common');

module.exports = merge(common, {
  mode: 'production',
  devtool: 'eval-source-map',
  entry: './index.prod.js',
  context: path.resolve(__dirname, 'src'),
  optimization: {
    minimize: false,
  },
  plugins: [
    new HtmlWebPackPlugin({
      template: path.join(__dirname, '/src/index.prod.html'),
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/,
        loader: 'css-loader',
      },
    ],
  },
  output: {
    filename: '[name].bundle.js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/',
  },
});
