import React from 'react';
import {Box} from 'grommet';
import FormattedText from '../../../components/formatted-text';

export default function NotAllowed() {
  return (
    <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
      <Box direction="row" justify="between">
        <FormattedText
          id="settings.billing.not-allowed"
          defaultMessage="You are not allowed to view this page. Contact an administrator if you think it's a mistake."
        />
      </Box>
    </Box>
  );
}
