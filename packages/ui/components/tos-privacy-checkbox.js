import React from 'react';
import {bool, func} from 'prop-types';
import {Box, Markdown, Text} from 'grommet';
import {TERMS_URL, PRIVACY_URL} from '@datawallet/constants/urls';

import CheckBox from './check-box';
import ExternalLink from './external-link';
import FormattedText from './formatted-text';

const TermsAndPrivacyLink = p => (
  <Text color="primary">
    <ExternalLink {...p} color="primary" />
  </Text>
);

export default function ToSAndPrivacyCheckbox({accepted, onChange}) {
  return (
    <Box direction="row" gap="medium" align="center">
      <CheckBox
        checked={accepted}
        color="primary"
        onChange={() => onChange(!accepted)}
        size="32px"
      />
      <FormattedText
        id="confirm-terms-and-conditions"
        defaultMessage={`I agree to the Datawallet [Terms of Service]({termsUrl}) and [Privacy Policy]({privacyUrl}).`}
        as={Markdown}
        values={{
          termsUrl: TERMS_URL,
          privacyUrl: PRIVACY_URL,
        }}
        components={{
          a: TermsAndPrivacyLink,
        }}
      />
    </Box>
  );
}

ToSAndPrivacyCheckbox.propTypes = {
  accepted: bool.isRequired,
  onChange: func.isRequired,
};
