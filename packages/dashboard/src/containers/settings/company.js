import React, {useState, useEffect} from 'react';
import AccountSettings from '@datawallet/ui/screens/admin/account-settings';
import Company from '../../state/company';

function CompanyProfile() {
  const {company, editSettings, fetching} = Company.useContainer();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    serviceHours: '',
    address: '',
    city: '',
    state: '',
    zip: '',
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
    await editSettings({settings: form});
  };

  return (
    <AccountSettings
      onInputChange={onInputChange}
      onSubmit={onSubmit}
      fetching={fetching}
      form={form}
    />
  );
}

export default CompanyProfile;
