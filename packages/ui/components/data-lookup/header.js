import React from 'react';
import {Box} from 'grommet';

import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';

const Header = () => (
  <RoundedBox
    withShadow={false}
    render={() => (
      <Box pad="large">
        <FormattedText
          id="activity.title"
          defaultMessage="Your data request"
          margin={{bottom: 'medium'}}
          size="2em"
          weight={500}
        />
        <FormattedText
          id="activity.subtitle"
          defaultMessage="Please submit the below information so we can begin the process of verifying your identity."
          size="large"
          color="dark-2"
          margin={{bottom: 'medium'}}
        />
      </Box>
    )}
  />
);

export default Header;
