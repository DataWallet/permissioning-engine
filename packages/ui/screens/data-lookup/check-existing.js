import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import EmailShortcuts from '../../components/data-lookup/email-shortcuts';

const CheckExisting = ({email, helpUrl}) => {
  return (
    <Box
      width="606px"
      alignSelf="center"
      pad={{top: '96px', horizontal: 'large'}}
    >
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="check.existing.title"
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />
            <Text size="large" color="dark" margin={{bottom: 'medium'}}>
              {email}
            </Text>
            <FormattedText
              id="check.existing.subtitle"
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

CheckExisting.propTypes = {
  email: PropTypes.string.isRequired,
  helpUrl: PropTypes.string.isRequired,
};

export default CheckExisting;
