import React from 'react';
import {Heading, Text, Box} from 'grommet';
import {FormattedMessage} from 'react-intl';
import {Link} from 'react-router-dom';

import Content from '../components/permissioning-app/content';

export default function ManageDataDetails() {
  return (
    <Content>
      <Link to="/data">Go back</Link>
      <FormattedMessage
        id="manage-data-details.title"
        defaultMessage="Marketing Communications"
        tagName={Heading}
      />
      <FormattedMessage
        id="manage-data.subtitle"
        defaultMessage="We use your data to improve GM services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
        tagName={Text}
      />
      <Box gap="medium">{/* <PermissionItem /> */}</Box>
    </Content>
  );
}
