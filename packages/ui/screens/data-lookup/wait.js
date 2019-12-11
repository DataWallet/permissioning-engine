import React from 'react';
import {Box} from 'grommet';
import {string} from 'prop-types';
import {DUMMY_COMPANY_URL} from '@datawallet/constants/urls';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import LogoBox from '../../components/data-lookup/logo-box';

let exitLink;
// TODO: get exitLink from maybe public company data?
if (window.location !== window.parent.location) {
  // The page is in an iframe
  exitLink = DUMMY_COMPANY_URL;
} else {
  // The page is not in an iframe
  exitLink = `${DUMMY_COMPANY_URL}/no-account`;
}

const Wait = ({companyName}) => {
  return (
    <LogoBox>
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
              defaultMessage="A data lookup can take up to 45 days to complete. If we find data you’ll be able to choose to download a copy or request for us to delete it."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => (
          <Box
            pad="large"
            align="end"
            border={{side: 'top', color: 'light-2', size: '1px'}}
          >
            <a href={exitLink} style={{textDecoration: 'none'}}>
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
      />
    </LogoBox>
  );
};

Wait.propTypes = {
  companyName: string.isRequired,
};

export default Wait;
