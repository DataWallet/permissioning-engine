import React, {useEffect} from 'react';
import * as R from 'ramda';
import DevelopersScreen from '@datawallet/ui/screens/admin/developers-settings';

import Company from '../../state/company';
import User from '../../state/user';
import Subscription from '../../state/subscription';

export default function Developer() {
  const {company} = Company.useContainer();
  const {subscription} = Subscription.useContainer();
  const {viewDevelopersPage, hasViewedDevelopersPage} = User.useContainer();
  useEffect(() => {
    if (!hasViewedDevelopersPage) {
      viewDevelopersPage();
    }
  }, [hasViewedDevelopersPage, viewDevelopersPage]);

  return (
    <DevelopersScreen
      company={company}
      planId={R.prop('planId', subscription)}
    />
  );
}
