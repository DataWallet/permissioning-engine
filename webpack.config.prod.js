const AdminConfig = require('./packages/dashboard/webpack.prod');
const PermissionSettingsConfig = require('./packages/permission-settings/webpack.prod');
const NoAccountAppConfig = require('./packages/no-account-app/webpack.prod');
const DataUploadConfig = require('./packages/data-upload/webpack.prod');
const SDKConfig = require('./packages/permissioning-engine-sdk/webpack.prod');

module.exports = [
  PermissionSettingsConfig,
  AdminConfig,
  NoAccountAppConfig,
  DataUploadConfig,
  SDKConfig,
];
