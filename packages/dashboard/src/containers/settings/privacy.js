import React, {useEffect, useState} from 'react';
import PrivacyScreen from '@datawallet/ui/screens/admin/account-settings/privacy-rights';
import Company from '../../state/company';
import Notification from '../../state/notifications';

function Privacy() {
  const {company, editSettings} = Company.useContainer();
  const {notify} = Notification.useContainer();
  const [form, setForm] = useState({
    privacy: '',
  });

  useEffect(() => {
    if (company) {
      setForm(company.settings);
    }
  }, [company]);

  const onChange = privacy => {
    setForm({privacy});
  };

  const onSubmit = async () => {
    await editSettings({
      settings: {...form, name: company.name, id: company.id},
    });
    notify({message: 'Privacy policy updated successfully!'});
  };
  return (
    <PrivacyScreen
      onChange={onChange}
      onSubmit={onSubmit}
      privacy={form.privacy}
    />
  );
}

export default Privacy;
