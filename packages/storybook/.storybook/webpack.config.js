const path = require('path');

const pathToInlineSvg = path.resolve(__dirname, '../../ui/svg');

module.exports = function overrideWebpackConfig({config}) {
  config.module.rules.push({
    test: /\/stories\/.*\.js?$/,
    loaders: [require.resolve('@storybook/addon-storysource/loader')],
    enforce: 'pre',
  });
  config.module.rules.push({
    test: /\.js/,
    exclude: /node_modules\/(?!@datawallet\/)/,
    loader: 'babel-loader',
    query: {
      presets: ['@babel/preset-react'],
    },
  });

  const fileLoaderRule = config.module.rules.find(rule =>
    rule.test.test('.svg'),
  );
  fileLoaderRule.exclude = pathToInlineSvg;

  config.module.rules.push({
    test: /.svg$/,
    use: ['@svgr/webpack'],
  });

  return config;
};
