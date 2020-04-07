import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {Checkmark} from 'grommet-icons';
import Button from '../components/button';

import RoundedBox from '../components/rounded-box';
import StatusTag from '../components/permissioning-app/status-tag';
import FormattedText from '../components/formatted-text';
import Content from '../components/permissioning-app/content';

const UserId = styled(Text)`
  text-overflow: ellipsis;
  overflow: hidden;
`;

const Identity = ({
  name,
  emails,
  phones,
  onRequestForm,
  verified,
  companyName,
}) => (
  <Content>
    <RoundedBox
      contentBackgroundColor="light-1"
      containerBoxStyle={{width: 'xlarge'}}
      render={() => (
        <Box pad="large">
          <FormattedText
            id="identity.title"
            defaultMessage="Manage accounts"
            margin={{bottom: 'medium'}}
            size="xxlarge"
            weight={500}
          />
          <FormattedText
            id="identity.subtitle"
            defaultMessage="To keep your {companyName} Datawallet private and secure, it’s tied to your verified identity. If you think you might have more data with us under different names or addresses, you can request a look up here."
            values={{companyName}}
            size="large"
            color="dark-2"
            margin={{bottom: 'medium'}}
          />

          <Box
            background="primary"
            width="medium"
            height="3.5em"
            justify="center"
            round="small"
          >
            <Button
              primary
              onClick={onRequestForm}
              label={
                <FormattedText
                  id="identity.request-btn"
                  defaultMessage="Request a data lookup"
                  color="light-1"
                  weight={500}
                  size="large"
                />
              }
            />
          </Box>
        </Box>
      )}
    />

    <RoundedBox
      contentBackgroundColor="light-1"
      render={() => (
        <Box width="xlarge" pad="large">
          <Box
            direction="row"
            justify="between"
            pad={{bottom: 'medium'}}
            border={{side: 'bottom', size: '1px', color: 'dark-4'}}
          >
            <Box pad={{right: 'medium'}}>
              <UserId size="large" weight={500}>
                {name}
              </UserId>
              <Text color="dark-2">Primary ID</Text>
            </Box>

            <StatusTag
              background="primary"
              statusColor="light-1"
              icon={<Checkmark color="light-1" size="small" />}
              statusText={verified ? 'Verified' : 'Unverified'}
            />
          </Box>

          {emails.map(email => (
            <Box
              key={email}
              direction="row"
              pad={{vertical: 'medium'}}
              border={{side: 'bottom', size: '1px', color: 'dark-4'}}
            >
              <Text style={{width: 120}}>Email</Text>
              <Text color="dark-2">{email}</Text>
            </Box>
          ))}

          {phones.map(phone => (
            <Box
              key={phone}
              direction="row"
              pad={{vertical: 'medium'}}
              border={{side: 'bottom', size: '1px', color: 'dark-4'}}
            >
              <Text style={{width: 120}}>Phone</Text>
              <Text color="dark-2">{phone}</Text>
            </Box>
          ))}
        </Box>
      )}
    />
  </Content>
);

Identity.propTypes = {
  name: PropTypes.string.isRequired,
  emails: PropTypes.arrayOf(PropTypes.string).isRequired,
  phones: PropTypes.arrayOf(PropTypes.string).isRequired,
  onRequestForm: PropTypes.func.isRequired,
  verified: PropTypes.bool.isRequired,
  companyName: PropTypes.string.isRequired,
};

export default Identity;
