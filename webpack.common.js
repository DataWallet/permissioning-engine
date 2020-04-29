const {CleanWebpackPlugin} = require('clean-webpack-plugin');
const {EnvironmentPlugin, IgnorePlugin} = require('webpack');

const isProd = process.env.NODE_ENV === 'production';

module.exports = {
  plugins: [
    new CleanWebpackPlugin(),
    new EnvironmentPlugin({
      CI: false,
      STAGING: false,
      REACT_APP_STAGING: false,
      TEST: false,
    }),
    new IgnorePlugin(/^\.\/locale$/, /moment$/),
  ],
  resolve: {
    extensions: ['*', '.js', '.jsx', '.css'],
  },
  // webpack 5 beta
  // experiments: {
  //   asyncWebAssembly: true,
  //   importAsync: true,
  //   importAwait: true,
  //   mjs: true,
  //   outputModule: true,
  //   syncWebAssembly: true,
  // },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'cache-loader',
            options: {
              cacheDirectory: './.cache',
            },
          },
          {
            loader: 'thread-loader',
            // loaders with equal options will share worker pools
            options: {
              // Allow to respawn a dead worker pool
              // respawning slows down the entire compilation
              // and should be set to false for development
              poolRespawn: false,

              // timeout for killing the worker processes when idle
              // defaults to 500 (ms)
              // can be set to Infinity for watching builds to keep workers alive
              poolTimeout: 2000,

              // name of the pool
              // can be used to create different pools with elsewise identical options
              name: 'permissioning-engine-monorepo',
            },
          },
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
                    targets: isProd
                      ? '> 0.25%, not dead'
                      : 'last 1 chrome version',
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
                isProd && [
                  'transform-react-remove-prop-types',
                  {
                    mode: 'remove',
                  },
                ],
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
