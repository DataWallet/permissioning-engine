import React from 'react';
import {Box} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';

import ChevyLogo from '../../images/chevrolet-logo.png';

const Wait = () => {
  return (
    <Box
      fill
      direction="row"
      pad={{left: 'xlarge', right: 'large'}}
      justify="around"
    >
      <Box
        width="240px"
        height="150px"
        flex={{shrink: 0}}
        background={`url(${ChevyLogo})`}
      />

      <Box width="606px">
        <RoundedBox
          withShadow={false}
          headerRender={() => (
            <Box pad={{horizontal: 'large'}}>
              <FormattedText
                id="check.title"
                defaultMessage="That’s it! We’re looking up your data. We’ll send an you an email to let you know if we find anything."
                margin={{bottom: 'small'}}
                size="2em"
                weight="bold"
              />

              <FormattedText
                id="activity.subtitle"
                defaultMessage="A data lookup can take up to 30 days to complete. If we find data you’ll be able to choose to download a copy or request for us delete it."
                size="large"
                color="dark-2"
              />
            </Box>
          )}
          render={() => (
            <Box alignSelf="end" pad="large">
              <a href="https://www.chevrolet.com/" target="blank">
                <Button primary width={null}>
                  Continue to chevrolet.com
                </Button>
              </a>
            </Box>
          )}
        />
      </Box>
    </Box>
  );
};

export default Wait;
