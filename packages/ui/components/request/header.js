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
          defaultMessage="Request a Data Lookup"
          margin={{bottom: 'medium'}}
          size="2em"
          weight="bold"
        />
        <FormattedText
          id="activity.subtitle"
          defaultMessage="If you think you might have data with us, you can ask us to take a look into our systems to check. If we find something we’ll give you options to download or delete your data."
          size="large"
          color="dark-2"
          margin={{bottom: 'small'}}
        />
        <FormattedText
          id="activity.subtitle"
          defaultMessage="We’ll automatically delete and data gathered during this request within 24 hours of it being processed."
          size="large"
          color="dark-2"
          margin={{bottom: 'medium'}}
        />
      </Box>
    )}
  />
);

export default Header;
