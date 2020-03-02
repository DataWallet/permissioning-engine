import React, {useEffect} from 'react';
import DevelopersScreen from '@datawallet/ui/screens/admin/developers-settings';

import Company from '../../state/company';
import User from '../../state/user';

export default function Developer() {
  const {company} = Company.useContainer();
  const {viewDevelopersPage, hasViewedDevelopersPage} = User.useContainer();
  useEffect(() => {
    if (!hasViewedDevelopersPage) {
      viewDevelopersPage();
    }
  }, [hasViewedDevelopersPage, viewDevelopersPage]);

  return <DevelopersScreen company={company} />;
}
