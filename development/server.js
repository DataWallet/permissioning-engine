const WebpackDevServer = require('webpack-dev-server');
const webpack = require('webpack');
const config = require('../webpack.config');

const compiler = webpack(config);

const DEV_APPS = {
  'permission-settings': {
    port: 1234,
  },
  dashboard: {
    port: 1235,
  },
  'no-account-app': {
    port: 1236,
  },
  'data-upload': {
    port: 1237,
  },
};

Object.keys(DEV_APPS).forEach((key, idx) => {
  const server = new WebpackDevServer(
    compiler.compilers[idx],
    config[idx].devServer,
  );
  server.listen(DEV_APPS[key].port, 'localhost');
});
