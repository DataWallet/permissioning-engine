import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import Content from '../../components/permissioning-app/content';
import FormattedText from '../../components/formatted-text';

const ContactUs = ({companyData}) => {
  return (
    <Content>
      <RoundedBox
        render={() => (
          <Box>
            <Box
              pad={{horizontal: 'large', vertical: 'large'}}
              border={{side: 'bottom', color: 'light-6'}}
              align="center"
              gap="small"
            >
              <FormattedText
                id="learn.title"
                defaultMessage="Contact us"
                size="xxlarge"
                weight={500}
              />
              <FormattedText
                id="learn.description"
                defaultMessage="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                size="large"
                color="dark-2"
              />
            </Box>
            <Box
              border={{side: 'bottom', color: 'light-6'}}
              pad={{vertical: 'large', horizontal: 'large'}}
              gap="small"
            >
              <FormattedText
                id="learn.agent"
                defaultMessage="Talk to an agent"
                size="large"
                weight={500}
              />
              <Box direction="row" gap="small">
                <FormattedText
                  id="learn.phone"
                  defaultMessage="Please call"
                  color="dark-2"
                />
                {companyData.phone && (
                  <Text color="dark-2"> {companyData.phone}</Text>
                )}
              </Box>
              <Box direction="row" gap="small">
                <FormattedText
                  id="learn.hours"
                  defaultMessage="Opening hours"
                  color="dark-2"
                />
                {companyData.serviceHours && (
                  <Text color="dark-2"> {companyData.serviceHours}</Text>
                )}
              </Box>
            </Box>
            <Box pad={{vertical: 'large', horizontal: 'large'}} gap="small">
              <FormattedText
                id="learn.write"
                defaultMessage="Write to us"
                size="large"
                weight={500}
              />
              <Box gap="small">
                <Text color="dark-2"> {companyData.name}</Text>
                {companyData.address && (
                  <Box direction="row" gap="xsmall">
                    <Text color="dark-2"> {companyData.address}</Text>,
                    <Text color="dark-2"> {companyData.zip}</Text>
                  </Box>
                )}
                {companyData.city && (
                  <Text color="dark-2"> {companyData.city}</Text>
                )}
                {companyData.state && (
                  <Text color="dark-2"> {companyData.state}</Text>
                )}
              </Box>
            </Box>
          </Box>
        )}
      />
    </Content>
  );
};

ContactUs.propTypes = {
  companyData: PropTypes.shape({
    name: PropTypes.string.isRequired,
    phone: PropTypes.string,
    serviceHours: PropTypes.string,
    zip: PropTypes.string,
    address: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
  }).isRequired,
};

export default ContactUs;
