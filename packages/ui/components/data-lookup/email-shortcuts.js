import React from 'react';
import {Box, ResponsiveContext} from 'grommet';

import Button from '../button';
import FormattedText from '../formatted-text';

const EmailShortcuts = () => (
  <ResponsiveContext.Consumer>
    <Box
      direction="row"
      justify="end"
      pad="large"
      border={{side: 'top', color: 'light-3', size: '1px'}}
    >
      <Box direction="row">
        <a
          href="https://outlook.live.com/"
          target="blank"
          style={{textDecoration: 'none'}}
        >
          <Button
            primary
            width="100px"
            margin={{right: 'medium'}}
            label={
              <FormattedText
                id="email.btn.outlook"
                defaultMessage="Outlook"
                color="light-1"
              />
            }
          />
        </a>

        <a
          href="https://mail.google.com"
          target="blank"
          style={{textDecoration: 'none'}}
        >
          <Button
            primary
            width="100px"
            label={
              <FormattedText
                id="email.btn.gmail"
                defaultMessage="Gmail"
                color="light-1"
              />
            }
          />
        </a>
      </Box>
    </Box>
  </ResponsiveContext.Consumer>
);

export default EmailShortcuts;
