import React from 'react';
import {Box} from 'grommet';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {oneOf} from 'prop-types';

import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';

const Header = ({requestType}) => (
  <RoundedBox
    withShadow={false}
    render={() => (
      <Box pad="large">
        <FormattedText
          id={`request-form.${requestType}.title`}
          margin={{bottom: 'medium'}}
          size="2em"
          weight={500}
        />
        <FormattedText
          id={`request-form.${requestType}.subtitle`}
          size="large"
          color="dark-2"
          margin={{bottom: 'medium'}}
        />
      </Box>
    )}
  />
);

Header.propTypes = {
  requestType: oneOf(Object.keys(ACTIONS)).isRequired,
};

export default Header;
