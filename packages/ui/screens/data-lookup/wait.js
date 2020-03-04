import React from 'react';
import {Box, ResponsiveContext} from 'grommet';
import {string} from 'prop-types';
import {daysToFullfill} from '@datawallet/common/shared/ccpa-min-requirements';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import LogoBox from '../../components/data-lookup/logo-box';
import ExternalLink from '../../components/external-link';
import {ONBOARDING_CONFIRMED} from '../../components/onboarding/no-account-steps';

const Wait = ({companyName, companyUrl, requestType}) => {
  return (
    <LogoBox className={ONBOARDING_CONFIRMED.className} companyUrl={companyUrl}>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="wait.title"
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />

            <FormattedText
              id="wait.subtitle"
              values={{days: String(daysToFullfill(requestType))}}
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
                <ExternalLink
                  href={companyUrl}
                  style={{textDecoration: 'none'}}
                  openWindow={false}
                >
                  <Button
                    primary
                    pad={{horizontal: 'large'}}
                    label={
                      <FormattedText
                        id={companyName ? 'wait.btn.continue' : 'wait.btn.ok'}
                        values={{companyName}}
                        color="light-1"
                      />
                    }
                  />
                </ExternalLink>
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
  requestType: string.isRequired,
};

export default Wait;
