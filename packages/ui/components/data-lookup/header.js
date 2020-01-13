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
          margin={{bottom: 'medium'}}
          size="2em"
          weight={500}
        />
        <FormattedText
          id="activity.subtitle"
          size="large"
          color="dark-2"
          margin={{bottom: 'medium'}}
        />
      </Box>
    )}
  />
);

export default Header;
