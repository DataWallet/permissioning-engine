import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import EmailShortcuts from '../../components/data-lookup/email-shortcuts';

const CheckEmail = ({email, helpUrl}) => {
  return (
    <Box width="606px" alignSelf="center" pad={{horizontal: 'large'}}>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="check.title"
              defaultMessage="Check your primary email inbox"
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />
            <FormattedText
              id="check.email"
              defaultMessage={email}
              size="large"
              margin={{bottom: 'medium'}}
            />
            <FormattedText
              id="check.subtitle"
              defaultMessage="We’ve sent you a confirmation link to begin the process of verifying your identity. Please be sure to check your spam folder too."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => <EmailShortcuts helpUrl={helpUrl} />}
      />
    </Box>
  );
};

CheckEmail.propTypes = {
  email: PropTypes.string.isRequired,
  helpUrl: PropTypes.string.isRequired,
};

export default CheckEmail;
