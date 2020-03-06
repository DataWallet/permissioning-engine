import React, {useState, useEffect, useCallback} from 'react';
import * as R from 'ramda';
import {useLocation} from 'react-router-dom';
import AccountSettings from '@datawallet/ui/screens/admin/account-settings';
import Company from '../../state/company';
import Notification from '../../state/notifications';

function CompanyProfile() {
  const {state} = useLocation();
  const {company, editSettings, fetching} = Company.useContainer();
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
  });

  useEffect(() => {
    if (company) {
      setForm(company.settings);
    }
  }, [company]);

  const onInputChange = useCallback(evt => {
    const {name, value} = evt.target;
    setForm(prevForm => ({...prevForm, [name]: value}));
  }, []);

  const onSubmit = useCallback(async () => {
    await editSettings({
      settings: {...form, name: company.name, id: company.id},
    });
    notify({message: 'Company settings updated successfully!'});
  }, [company, editSettings, form, notify]);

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
