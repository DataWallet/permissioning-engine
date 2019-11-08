/* eslint-disable no-console */
import React from 'react';
import {addDecorator} from '@storybook/react';
import {IntlProvider} from 'react-intl';

import '@datawallet/ui/css/base.css';

const originalConsoleError = console.error;
if (console.error === originalConsoleError) {
  console.error = (...args) => {
    if (args[0].indexOf('[React Intl]') === 0) {
      return;
    }
    originalConsoleError.call(console, ...args);
  };
}

const IntlProviderDecorator = storyFn => (
  <IntlProvider locale="en">{storyFn()}</IntlProvider>
);
addDecorator(IntlProviderDecorator);

require('./modals/confirm');
require('./modals/permissioning-app/tx-details-modal');
require('./components/permission-settings/layout');
require('./components/permission-settings/permission-container');
require('./components/button');
require('./screens/activity');
require('./screens/rewards');
require('./screens/use-cases');
require('./screens/identity');
require('./screens/data-lookup/home');
require('./screens/data-lookup/request-form');
require('./screens/data-lookup/confirm-identity');
require('./screens/data-lookup/wait');
require('./screens/data-lookup/check-email');
require('./screens/data-lookup/check-existing');
require('./screens/data-lookup/existing-request');
require('./screens/data-lookup/check-phone');
require('./screens/user-requests');
require('./screens/admin/brand');
require('./screens/admin/configure');
require('./screens/admin/deploy');
require('./screens/admin/integrations');
require('./screens/admin/integrations-providers');
require('./screens/admin/account-settings');
