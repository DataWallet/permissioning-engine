import React from 'react';
import {Box} from 'grommet';
import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {oneOf, string} from 'prop-types';

import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';
import ExternalLink from '../external-link';

const Header = ({requestType, privacyUrl}) => {
  return (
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
          <ExternalLink href={privacyUrl}>
            <FormattedText
              id="request-form.privacyUrl"
              size="large"
              color="primary"
              margin={{bottom: 'medium'}}
            />
          </ExternalLink>
        </Box>
      )}
    />
  );
};

Header.propTypes = {
  requestType: oneOf(R.values(ACTIONS)).isRequired,
  privacyUrl: string.isRequired,
};

export default Header;
