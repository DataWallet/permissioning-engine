import React, {useEffect, useState, useCallback} from 'react';
import * as R from 'ramda';

import DevelopersScreen from '@datawallet/ui/screens/admin/developers-settings';

import Company from '../../state/company';
import Subscription from '../../state/subscription';
import Notification from '../../state/notifications';

export default function Developer() {
  const {company, editCustomSubdomain, fetching} = Company.useContainer();
  const {subscription} = Subscription.useContainer();
  const {notify} = Notification.useContainer();
  const [customSubdomain, setCustomSubdomain] = useState(
    company && company.customSubdomain,
  );

  useEffect(() => {
    if (company && company.customSubdomain) {
      setCustomSubdomain(company.customSubdomain);
    }
  }, [company]);

  const onSubmit = useCallback(async () => {
    try {
      await editCustomSubdomain({customSubdomain});
      await notify({message: 'Custom subdomain updated successfully!'});
    } catch (e) {
      await notify({
        message: e.message,
        type: 'ALERT',
      });
    }
  }, [customSubdomain, editCustomSubdomain, notify]);

  return (
    <DevelopersScreen
      company={company}
      planId={R.prop('planId', subscription)}
      customSubdomain={customSubdomain}
      onCustomSubdomainChange={setCustomSubdomain}
      onCustomSubdomainSave={onSubmit}
      savingCustomSubdomain={fetching}
    />
  );
}
