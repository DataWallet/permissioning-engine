import React, {useState, useEffect, useCallback} from 'react';
import * as R from 'ramda';
import {useLocation} from 'react-router-dom';
import AccountSettings from '@datawallet/ui/screens/admin/account-settings';
import Company from '../../state/company';
import Notification from '../../state/notifications';

function CompanyProfile() {
  const {state} = useLocation();
  const {
    company,
    editSettings,
    editCustomSubdomain,
    fetching,
  } = Company.useContainer();
  const {notify} = Notification.useContainer();
  const [form, setForm] = useState({
    phone: '',
    serviceHours: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    homePageUrl: '',
    email: '',
    helpUrl: '',
    privacyUrl: '',
    customSubdomain: '',
  });

  useEffect(() => {
    if (company) {
      setForm({
        ...company.settings,
        customSubdomain: company.customSubdomain,
      });
    }
  }, [company]);

  const onInputChange = useCallback(evt => {
    const {name, value} = evt.target;
    setForm(prevForm => ({...prevForm, [name]: value}));
  }, []);

  const onSubmit = useCallback(async () => {
    try {
      await Promise.all([
        editSettings({
          settings: {...form, name: company.name, id: company.id},
        }),
        editCustomSubdomain({customSubdomain: form.customSubdomain}),
      ]);
      await notify({message: 'Company settings updated successfully!'});
    } catch (e) {
      await notify({
        message: e.message,
        type: 'ALERT',
      });
    }
  }, [company, editSettings, editCustomSubdomain, form, notify]);

  return (
    <AccountSettings
      onInputChange={onInputChange}
      onSubmit={onSubmit}
      fetching={fetching}
      companyName={company && company.name}
      form={form}
      highlightedSection={R.prop('highlightedSection', state)}
    />
  );
}

export default CompanyProfile;
