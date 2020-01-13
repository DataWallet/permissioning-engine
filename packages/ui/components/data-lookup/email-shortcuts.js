import React from 'react';
import {string} from 'prop-types';
import {Box, ResponsiveContext} from 'grommet';

import Button from '../button';
import FormattedText from '../formatted-text';

const EmailShortcuts = ({helpUrl}) => (
  <ResponsiveContext.Consumer>
    {size => (
      <Box
        direction="row"
        justify="between"
        pad="large"
        border={{side: 'top', color: 'light-3', size: '1px'}}
      >
        {size === 'small' ? null : (
          <Button
            outline
            width="100px"
            label={
              <a
                href={helpUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{textDecoration: 'none'}}
              >
                <FormattedText id="email.btn.help" />
              </a>
            }
          />
        )}

        <Box direction="row">
          <a
            href="https://outlook.live.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{textDecoration: 'none'}}
          >
            <Button
              primary
              width="100px"
              margin={{right: 'medium'}}
              label={<FormattedText id="email.btn.outlook" color="light-1" />}
            />
          </a>

          <a
            href="https://mail.google.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{textDecoration: 'none'}}
          >
            <Button
              primary
              width="100px"
              label={<FormattedText id="email.btn.gmail" color="light-1" />}
            />
          </a>
        </Box>
      </Box>
    )}
  </ResponsiveContext.Consumer>
);

EmailShortcuts.propTypes = {
  helpUrl: string.isRequired,
};

export default EmailShortcuts;
