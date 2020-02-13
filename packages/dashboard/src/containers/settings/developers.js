import React from 'react';
import DevelopersScreen from '@datawallet/ui/screens/admin/developers-settings';

import Company from '../../state/company';
import User from '../../state/user';

export default function Developer() {
  const {company} = Company.useContainer();
  const {viewDevelopersPage} = User.useContainer();
  viewDevelopersPage();
  return <DevelopersScreen company={company} />;
}
