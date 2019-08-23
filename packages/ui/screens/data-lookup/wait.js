import React from 'react';
import {Box} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import LogoBox from '../../components/data-lookup/logo-box';

const Wait = () => {
  return (
    <LogoBox>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="wait.title"
              defaultMessage="That’s it! We’re looking up your data. We’ll send an you an email to let you know if we find anything."
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />

            <FormattedText
              id="wait.subtitle"
              defaultMessage="A data lookup can take up to 30 days to complete. If we find data you’ll be able to choose to download a copy or request for us delete it."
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
            <a
              href="https://www.chevrolet.com/"
              target="blank"
              style={{textDecoration: 'none'}}
            >
              <Button
                primary
                pad={{horizontal: 'large'}}
                label={
                  <FormattedText
                    id="wait.btn.continue"
                    defaultMessage="Continue to chevrolet.com"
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

export default Wait;
