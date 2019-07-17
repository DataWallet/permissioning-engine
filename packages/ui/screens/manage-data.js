import React from 'react';
import {Heading, Text} from 'grommet';
import {FormattedMessage} from 'react-intl';
import {Link} from 'react-router-dom';

import Content from '../components/permissioning-app/content';

export default function ManageData() {
  return (
    <Content>
      <FormattedMessage
        id="manage-data.title"
        defaultMessage="How we use your data"
        tagName={Heading}
      />
      <FormattedMessage
        id="manage-data.subtitle"
        defaultMessage="We use your data to improve GM services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
        tagName={Text}
      />
      <Link to="/data/123">See detail - bad link</Link>
      <Link to="/data/car">See detail - good link</Link>
    </Content>
  );
}
