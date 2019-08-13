import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {Checkmark} from 'grommet-icons';

import RoundedBox from '../components/rounded-box';
import FormattedText from '../components/formatted-text';
import Button from '../components/button';
import Content from '../components/permissioning-app/content';

const Identity = ({name, emails, phones, onRequestForm}) => (
  <Content>
    <Box width="606px" align="stretch">
      <RoundedBox
        withShadow={false}
        render={() => (
          <Box pad="large">
            <FormattedText
              id="identity.title"
              defaultMessage="Manage your identity"
              margin={{bottom: 'medium'}}
              size="2em"
              weight="bold"
            />
            <FormattedText
              id="identity.subtitle"
              defaultMessage="To keep your GM Datawallet private and secure, it’s tied to your verified identity. If you think you might have more data with us under different names or addresses, you can request a look up here."
              size="large"
              color="dark-2"
              margin={{bottom: 'medium'}}
            />

            <Button onClick={onRequestForm}>Request a data lookup</Button>
          </Box>
        )}
      />

      <RoundedBox
        withShadow={false}
        render={() => (
          <Box width="606px" pad="large">
            <Box
              direction="row"
              justify="between"
              pad={{bottom: 'medium'}}
              border={{side: 'bottom', size: '1px', color: 'dark-4'}}
            >
              <Box>
                <Text size="16px" color="dark-1" weight="bold">
                  {name}
                </Text>
                <Text color="dark-2">Primary ID</Text>
              </Box>

              <Box
                direction="row"
                align="center"
                background="primary"
                round="16px"
                pad={{horizontal: 'medium', vertical: 'small'}}
              >
                <Checkmark color="white" size="small" />
                <Text color="white" margin={{left: 'small'}}>
                  Verified
                </Text>
              </Box>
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
    </Box>
  </Content>
);

Identity.propTypes = {
  name: PropTypes.string.isRequired,
  emails: PropTypes.arrayOf(PropTypes.string).isRequired,
  phones: PropTypes.arrayOf(PropTypes.string).isRequired,
  onRequestForm: PropTypes.func.isRequired,
};

export default Identity;
