const AdminConfig = require('./packages/dashboard/webpack.dev');
const PermissionSettingsConfig = require('./packages/permission-settings/webpack.dev');
const NoAccountAppConfig = require('./packages/no-account-app/webpack.dev');
const DataUploadConfig = require('./packages/data-upload/webpack.dev');
const SecureExecutionIframeConfig = require('./packages/secure-execution-iframe/webpack.dev');

module.exports = [
  PermissionSettingsConfig,
  AdminConfig,
  NoAccountAppConfig,
  DataUploadConfig,
  SecureExecutionIframeConfig,
];
