import React from 'react';
import {Box} from 'grommet';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {oneOf, string} from 'prop-types';

import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';

const Header = ({requestType, privacyUrl}) => {
  const hasPrivacyUrl = requestType === ACTIONS.DO_NOT_SELL;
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
          {hasPrivacyUrl && (
            <a href={privacyUrl} target="_blank" rel="noreferrer noopener">
              <FormattedText
                id={`request-form.${requestType}.privacyUrl`}
                size="large"
                color="primary"
                margin={{bottom: 'medium'}}
              />
            </a>
          )}
        </Box>
      )}
    />
  );
};

Header.propTypes = {
  requestType: oneOf(Object.keys(ACTIONS)).isRequired,
  privacyUrl: string.isRequired,
};

export default Header;
