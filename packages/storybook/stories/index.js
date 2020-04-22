/* eslint-disable no-console */
import React from 'react';
import {addDecorator} from '@storybook/react';
import {IntlProvider} from 'react-intl';

import '@datawallet/ui/css/base.css';

const IntlProviderDecorator = storyFn => (
  <IntlProvider locale="en">{storyFn()}</IntlProvider>
);
addDecorator(IntlProviderDecorator);

require('./modals/confirm');
require('./modals/permissioning-app/tx-details-modal');
require('./modals/dashboard/upgrade-modal');
require('./components/permission-settings/layout');
require('./components/permission-settings/permission-container');
require('./components/dashboard/menu');
require('./components/dashboard/checklist');
require('./components/dashboard/checkout');
require('./components/dashboard/data-dropdown');
require('./components/button');
require('./screens/activity');
require('./screens/rewards');
require('./screens/use-cases');
require('./screens/identity');
require('./screens/data-lookup/home');
require('./screens/data-lookup/select-request-type');
require('./screens/data-lookup/request-form');
require('./screens/data-lookup/do-not-sell-form');
require('./screens/data-lookup/confirm-identity');
require('./screens/data-lookup/wait');
require('./screens/data-lookup/check-email');
require('./screens/data-lookup/check-existing');
require('./screens/data-lookup/existing-request');
require('./screens/data-lookup/check-phone');
require('./screens/admin/brand');
require('./screens/admin/configure');
require('./screens/admin/deploy');
require('./screens/admin/integrations');
require('./screens/admin/integrations-providers');
require('./screens/admin/account-settings');
require('./screens/admin/developers-settings');
require('./screens/admin/billing-settings');
require('./screens/admin/home');
require('./screens/data-upload');
