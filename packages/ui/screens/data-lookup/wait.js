import React from 'react';
import {Box, ResponsiveContext} from 'grommet';
import {string} from 'prop-types';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import LogoBox from '../../components/data-lookup/logo-box';

const Wait = ({companyName, companyUrl}) => {
  return (
    <LogoBox companyUrl={companyUrl}>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="wait.title"
              defaultMessage="That’s it! We’re looking up your data. We’ll send you an email to let you know if we find anything."
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />

            <FormattedText
              id="wait.subtitle"
              defaultMessage="A data request can take up to 45 days to complete. You will be notified of the fulfillment or rejection of your request."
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
                        id="wait.btn.continue"
                        defaultMessage={
                          companyName ? 'Continue to {companyName}' : 'Ok'
                        }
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
