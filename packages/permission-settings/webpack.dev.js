/* eslint-disable import/no-extraneous-dependencies */
const HtmlWebPackPlugin = require('html-webpack-plugin');
const merge = require('webpack-merge');
const path = require('path');
const common = require('../../webpack.common');

module.exports = merge(common, {
  name: 'permission-settings',
  mode: 'development',
  entry: './index.dev.js',
  context: path.resolve(__dirname, 'src'),
  devtool: 'eval-cheap-source-map',
  devServer: {
    historyApiFallback: true,
    hot: true,
    contentBase: './dist',
    publicPath: '/',
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  plugins: [
    new HtmlWebPackPlugin({
      template: path.join(__dirname, '/src/index.dev.html'),
    }),
  ],
  output: {
    publicPath: '/',
  },
});
