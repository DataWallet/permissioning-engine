import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';

const CheckEmail = ({email}) => {
  return (
    <Box width="606px" alignSelf="center">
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
              id="check.subtitle"
              defaultMessage={email}
              size="large"
              color="dark"
              margin={{bottom: 'medium'}}
            />
            <FormattedText
              id="activity.subtitle"
              defaultMessage="We’ve sent you a confirmation link to verify your identity. Please be sure to check your spam folder too."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => (
          <Box direction="row" justify="between" pad="large">
            <Button color="white" border width={null}>
              Help
            </Button>

            <Box direction="row">
              <a href="https://outlook.live.com/" target="blank">
                <Button primary width={null} margin={{right: 'medium'}}>
                  Outlook
                </Button>
              </a>

              <a href="https://mail.google.com" target="blank">
                <Button primary width={null}>
                  Gmail
                </Button>
              </a>
            </Box>
          </Box>
        )}
      />
    </Box>
  );
};

CheckEmail.propTypes = {
  email: PropTypes.string.isRequired,
};

export default CheckEmail;
