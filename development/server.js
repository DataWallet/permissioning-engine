const WebpackDevServer = require('webpack-dev-server');
const webpack = require('webpack');
const weblog = require('webpack-log');
const config = require('../webpack.config.dev');

const compiler = webpack(config);

const DEV_APPS = {
  'permission-settings': {
    port: 1234,
  },
  // dashboard: {
  //   port: 1235,
  // },
  // 'no-account-app': {
  //   port: 1236,
  // },
  // 'data-upload': {
  //   port: 1237,
  // },
  'secure-execution-iframe': {
    port: 1240,
  },
};

Object.keys(DEV_APPS).forEach(key => {
  const thisCompiler = compiler.compilers.find(({name}) => name === key);
  const thisConfig = config.find(({name}) => name === key);

  const server = new WebpackDevServer(
    thisCompiler,
    {
      ...thisConfig.devServer,
      progress: true,
      stats: {
        cached: false,
        chunks: false,
        modules: false,
        assets: false,
        entrypoints: false,
        colors: true,
        version: false,
      },
      // NOTE: this is commented out while waiting for https://github.com/webpack/webpack-dev-server/pull/2386 to
      // just forward the logger to the webpack-dev-middleware
      // we can remove it then.
      // logger: weblog({
      //   level: 'info',
      //   name: key,
      // }),
    },
    weblog({
      level: 'info',
      name: `[${key}]`,
    }),
  );
  server.listen(DEV_APPS[key].port, 'localhost');
});
