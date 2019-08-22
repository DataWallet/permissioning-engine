import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';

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
        render={() => (
          <Box direction="row" justify="between" pad="large">
            <Button
              color="white"
              border
              label={
                <FormattedText id="email.btn.help" defaultMessage="Help" />
              }
            />

            <Box direction="row">
              <a href="https://outlook.live.com/" target="blank">
                <Button
                  primary
                  margin={{right: 'medium'}}
                  label={
                    <FormattedText
                      id="email.btn.outlook"
                      defaultMessage="Outlook"
                    />
                  }
                />
              </a>

              <a href="https://mail.google.com" target="blank">
                <Button
                  primary
                  label={
                    <FormattedText
                      id="email.btn.gmail"
                      defaultMessage="Gmail"
                    />
                  }
                />
              </a>
            </Box>
          </Box>
        )}
      />
    </Box>
  );
};

CheckExisting.propTypes = {
  email: PropTypes.string.isRequired,
};

export default CheckExisting;
