import React from 'react';
import {Box} from 'grommet';

import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';

export default function ForgotScreen() {
  return (
    <Box justify="center" align="center" height="100vh" flex={{grow: 1}}>
      <RoundedBox
        containerBoxStyle={{width: 'xlarge'}}
        headerRender={() => (
          <Box
            pad={{horizontal: 'large', bottom: 'medium'}}
            border={{side: 'bottom', color: 'light-2'}}
          >
            <FormattedText
              id="registered.title"
              defaultMessage="Thanks for signing up"
              size="xxlarge"
            />
          </Box>
        )}
        render={() => (
          <Box pad={{horizontal: 'large', bottom: 'medium'}}>
            <FormattedText
              id="registered.text"
              defaultMessage="Please check your email for a confirmation link. You'll soon be able to configure your company's Datawallet."
              color="dark-2"
            />
          </Box>
        )}
      />
    </Box>
  );
}
