import React, {useState, useEffect} from 'react';
import AccountSettings from '@datawallet/ui/screens/admin/account-settings';
import Company from '../../state/company';
import Notification from '../../state/notifications';

function CompanyProfile() {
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

  const onInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  const onSubmit = async () => {
    await editSettings({
      settings: {...form, name: company.name, id: company.id},
    });
    notify({message: 'Company settings updated successfully!'});
  };

  return (
    <AccountSettings
      onInputChange={onInputChange}
      onSubmit={onSubmit}
      fetching={fetching}
      companyName={company && company.name}
      form={form}
    />
  );
}

export default CompanyProfile;
