// eslint-disable-next-line
const {CleanWebpackPlugin} = require('clean-webpack-plugin');
// eslint-disable-next-line
const {EnvironmentPlugin} = require('webpack');

module.exports = {
  name: 'sdk',
  plugins: [
    new CleanWebpackPlugin(),
    new EnvironmentPlugin({
      CI: false,
      STAGING: false,
      REACT_APP_STAGING: false,
      TEST: false,
    }),
  ],
  resolve: {
    extensions: ['*', '.js', '.jsx'],
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'babel-loader',
            options: {
              cacheDirectory: true,
              presets: [
                [
                  '@babel/preset-env',
                  {
                    useBuiltIns: 'usage',
                    corejs: {version: 3, proposals: true},
                    targets: '> 0.25%, not dead',
                    modules: false,
                  },
                ],
                '@babel/react',
              ],
              plugins: [
                '@babel/proposal-class-properties',
                '@babel/plugin-proposal-object-rest-spread',
                '@babel/plugin-syntax-dynamic-import',
                'macros',
                'babel-plugin-preval',
                [
                  '@babel/plugin-transform-runtime',
                  {
                    corejs: 3,
                  },
                ],
                [
                  'babel-plugin-styled-components',
                  {
                    pure: true,
                  },
                ],
                'babel-plugin-ramda',
              ].filter(Boolean),
            },
          },
        ],
      },
      {
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      },
      {
        test: /\.html$/,
        loader: 'html-loader',
      },
      {
        test: /\.(png|jpe?g|gif|eot|ttf|woff|woff2)$/i,
        loader: 'url-loader',
        options: {
          limit: 10000,
        },
      },
    ],
  },
};
