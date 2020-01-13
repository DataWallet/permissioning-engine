import React from 'react';
import {Box, ResponsiveContext} from 'grommet';
import {string} from 'prop-types';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import LogoBox from '../../components/data-lookup/logo-box';

const Wait = ({companyName, companyUrl}) => {
  const continueId = companyName ? 'wait.btn.continue' : 'wait.btn.ok';
  const defaultMessage = companyName ? 'Continue to {companyName}' : 'Ok';
  return (
    <LogoBox companyUrl={companyUrl}>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="wait.title"
              defaultMessage="Thank you for submitting your request. Please note that we may be reaching out to you for further information to verify your identity or process your request."
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />

            <FormattedText
              id="wait.subtitle"
              defaultMessage="Your data request can take up to 45 days to complete. You will be notified when we have fulfilled your request."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => (
          <ResponsiveContext.Consumer>
            {size => (
              <Box
                pad="large"
                align={size === 'small' ? 'center' : 'end'}
                border={{side: 'top', color: 'light-2', size: '1px'}}
              >
                <a href={companyUrl} style={{textDecoration: 'none'}}>
                  <Button
                    primary
                    pad={{horizontal: 'large'}}
                    label={
                      <FormattedText
                        id={continueId}
                        defaultMessage={defaultMessage}
                        values={{companyName}}
                        color="light-1"
                      />
                    }
                  />
                </a>
              </Box>
            )}
          </ResponsiveContext.Consumer>
        )}
      />
    </LogoBox>
  );
};

Wait.propTypes = {
  companyName: string.isRequired,
  companyUrl: string.isRequired,
};

export default Wait;
