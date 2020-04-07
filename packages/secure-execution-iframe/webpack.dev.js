/* eslint-disable import/no-extraneous-dependencies */
const HtmlWebPackPlugin = require('html-webpack-plugin');
const {EnvironmentPlugin} = require('webpack');
const merge = require('webpack-merge');
const path = require('path');
const common = require('../../webpack.common');

module.exports = merge(common, {
  name: 'secure-execution-iframe',
  mode: 'development',
  entry: './index.js',
  context: path.resolve(__dirname, 'src'),
  devtool: 'cheap-eval-source-map',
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
      template: path.join(__dirname, '/src/index.html'),
    }),
    new EnvironmentPlugin({
      IP_INFO_TOKEN: '',
    }),
  ],
  output: {
    publicPath: '/',
  },
});
