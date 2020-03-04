const {EnvironmentPlugin} = require('webpack');
process.env.STRIPE_PLAN_ID_ESSENTIALS_MONTHLY =
  'webpack-stripe-essential-monthly';
process.env.STRIPE_PLAN_ID_ESSENTIALS_YEARLY =
  'webpack-stripe-essentials-yearly';
process.env.STRIPE_PLAN_ID_PROFESSIONAL_MONTHLY =
  'webpack-stripe-professional-monthly';
process.env.STRIPE_PLAN_ID_PROFESSIONAL_YEARLY =
  'webpack-stripe-professional-yearly';

module.exports = function overrideWebpackConfig({config}) {
  config.module.rules.push({
    test: /\/stories\/.*\.js?$/,
    loaders: [require.resolve('@storybook/addon-storysource/loader')],
    enforce: 'pre',
  });
  config.module.rules.push({
    test: /\.js$/,
    exclude: /node_modules\/(?!@datawallet\/)/,
    loader: 'babel-loader',
    query: {
      presets: ['@babel/preset-react'],
    },
  });

  const fileLoaderRule = config.module.rules.find(rule =>
    rule.test.test('.svg'),
  );
  fileLoaderRule.exclude = /\.svg$/;

  config.module.rules.push({
    test: /.svg$/,
    use: ['@svgr/webpack'],
  });

  config.plugins.push(
    new EnvironmentPlugin([
      'STRIPE_PLAN_ID_ESSENTIALS_MONTHLY',
      'STRIPE_PLAN_ID_ESSENTIALS_YEARLY',
      'STRIPE_PLAN_ID_PROFESSIONAL_MONTHLY',
      'STRIPE_PLAN_ID_PROFESSIONAL_YEARLY',
    ]),
  );

  return config;
};
