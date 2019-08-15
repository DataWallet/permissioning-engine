/* eslint-disable no-console, no-require */
import React from 'react';
import {addDecorator} from '@storybook/react';
import {IntlProvider} from 'react-intl';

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

require('./modals/permissioning-app/tx-details-modal');
require('./components/permission-settings/layout');
require('./components/permission-settings/permission-container');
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
require('./screens/request/home');
require('./screens/request/request-form');
require('./screens/request/confirm-identity');
require('./screens/request/wait');
require('./modals/permissioning-app/permission-details-modal');
