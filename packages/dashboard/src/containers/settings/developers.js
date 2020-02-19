import React from 'react';
import DevelopersScreen from '@datawallet/ui/screens/admin/developers-settings';

import Company from '../../state/company';

export default function Developer() {
  const {company} = Company.useContainer();
  return <DevelopersScreen company={company} />;
}
