import React from 'react';
import {Box, Heading, Button} from 'grommet';
import {FormattedMessage} from 'react-intl';
import FormattedText from '@datawallet/ui/components/formatted-text';
import useAuthentication from '../utils/hooks/use-authentication';

const availableConfigurations = [
  {
    id: 'atlassian',
    name: 'Jira Service Desk',
    redirectURL: 'http://localhost:3000/auth/atlassian',
  },
  {
    id: 'salesforce',
    name: 'Salesforce Tickets',
    redirectURL: 'http://localhost:3000/auth/salesforce',
  },
  {
    id: 'trello',
    name: 'Trello Board',
    redirectURL: 'http://localhost:3000/auth/trello',
  },
];

export default function Configure() {
  const {session} = useAuthentication();
  return (
    <Box pad="medium">
      <FormattedMessage id="configure.title">
        {text => <Heading>{text}</Heading>}
      </FormattedMessage>
      {/* <Box>
        <FormattedMessage id="configure.configurations-enabled">
          {text => <Heading size="2">{text}</Heading>}
        </FormattedMessage>
        <Box pad={{top: 'large'}} gap="small">
        {
          availableConfigurations.map(({ id, name, redirectURL }) => (
            <Box id={id}>
              <a href={redirectURL}>
                <Button
                  primary
                  label={<FormattedText
                    id="configure.connect-button"
                    values={{name}}
                  />}
                />
              </a>
            </Box>
          ))
        }
        </Box>
      </Box> */}
      <Box>
        <FormattedMessage id="configure.configurations-available">
          {text => <Heading size="2">{text}</Heading>}
        </FormattedMessage>
        <Box pad={{top: 'large'}} gap="small">
          {availableConfigurations.map(({id, name, redirectURL}) => (
            <Box id={id}>
              <a href={`${redirectURL}?token=${session.token}`}>
                <Button
                  primary
                  label={
                    <FormattedText
                      id="configure.connect-button"
                      values={{name}}
                    />
                  }
                />
              </a>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
