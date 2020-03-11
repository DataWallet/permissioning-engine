const AdminConfig = require('./packages/dashboard/webpack.dev');
const PermissionSettingsConfig = require('./packages/permission-settings/webpack.dev');
const NoAccountAppConfig = require('./packages/no-account-app/webpack.dev');
const DataUploadConfg = require('./packages/data-upload/webpack.dev');
const RemoteChoicesDemoConfig = require('./packages/remote-choices-demo/webpack.dev');
const PermissioningEngineSDKConfig = require('./packages/permissioning-engine-sdk/webpack.dev');

module.exports = [
  PermissionSettingsConfig,
  AdminConfig,
  NoAccountAppConfig,
  DataUploadConfg,
  RemoteChoicesDemoConfig,
  PermissioningEngineSDKConfig,
];
