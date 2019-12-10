import React from 'react';
import {withRouter} from 'react-router';
import ContactUs from '@datawallet/ui/screens/activity/contact';
import Back from '@datawallet/ui/components/back';
import Company from '../../state/company';

function ContactUsContainer() {
  const {publicData} = Company.useContainer();

  return (
    <>
      <Back url="/home" />
      <ContactUs companyData={publicData} />
    </>
  );
}

export default withRouter(ContactUsContainer);
