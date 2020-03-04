import React from 'react';
import * as R from 'ramda';
import DevelopersScreen from '@datawallet/ui/screens/admin/developers-settings';

import Company from '../../state/company';
import Subscription from '../../state/subscription';

export default function Developer() {
  const {company} = Company.useContainer();
  const {subscription} = Subscription.useContainer();

  return (
    <DevelopersScreen
      company={company}
      planId={R.prop('planId', subscription)}
    />
  );
}
