import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import EmailShortcuts from '../../components/data-lookup/email-shortcuts';

const CheckExisting = ({email}) => {
  return (
    <Box width="606px" alignSelf="center">
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="check.title"
              defaultMessage="Check your email inbox"
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />
            <Text size="large" color="dark" margin={{bottom: 'medium'}}>
              {email}
            </Text>
            <FormattedText
              id="check.subtitle"
              defaultMessage="We’ve sent you a secure link to view your data lookup. Please be sure to check your spam folder too."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => <EmailShortcuts />}
      />
    </Box>
  );
};

CheckExisting.propTypes = {
  email: PropTypes.string.isRequired,
};

export default CheckExisting;
