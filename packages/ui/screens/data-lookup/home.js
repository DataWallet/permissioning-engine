/* eslint-disable react/no-array-index-key */

import React from 'react';
import PropTypes from 'prop-types';
import {Box, ResponsiveContext, Text} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import LogoBox from '../../components/data-lookup/logo-box';

function ContactSection({id, defaultMessage, rows}) {
  return (
    <Box basis="50%" wrap>
      <FormattedText
        id={id}
        defaultMessage={defaultMessage}
        size="large"
        color="dark-1"
        weight={500}
        margin={{bottom: 'small'}}
      />
      {rows.map((row, i) => {
        if (!row || (typeof row === 'object' && !row.text)) {
          return <></>;
        }

        if (row && row.text) {
          return (
            <a href={row.link}>
              <Text key={i} color="dark-2" wordBreak="break-all">
                {row.text}
              </Text>
            </a>
          );
        }

        return (
          <Text key={i} color="dark-2" wordBreak="break-all">
            {row}
          </Text>
        );
      })}
    </Box>
  );
}

ContactSection.propTypes = {
  id: PropTypes.string.isRequired,
  defaultMessage: PropTypes.string.isRequired,
  rows: PropTypes.arrayOf(PropTypes.oneOf(PropTypes.string, PropTypes.object))
    .isRequired,
};

const Home = ({
  companyName,
  onRequestForm,
  onExisting,
  companySettings = {},
  companyContactInfo = {},
  companyUrl,
}) => {
  return (
    <LogoBox companyUrl={companyUrl}>
      <RoundedBox
        withShadow={false}
        render={() => (
          <Box pad="large" gap="medium">
            <FormattedText
              id="home.title"
              defaultMessage="Your Data and {companyName}"
              values={{
                companyName,
              }}
              size="2em"
              weight="bold"
            />
            <FormattedText
              id="home.subtitle1"
              defaultMessage="If you are a California resident, you may request information about our collection of your personal information, or request that we delete that information. Before we can fulfill your request, we are required by law to verify your identity. Please make a selection below to begin this process or to check the status of an existing request."
              size="large"
              color="dark-2"
              margin={{bottom: 'medium'}}
            />

            <Button
              primary
              onClick={onRequestForm}
              label={
                <FormattedText
                  id="home.btn.request"
                  defaultMessage="Make a data request"
                  color="light-1"
                />
              }
            />
            <Button
              onClick={onExisting}
              color="dark-4"
              label={
                <FormattedText
                  id="home.btn.existing"
                  color="dark-2"
                  defaultMessage="Check an existing request"
                />
              }
            />
          </Box>
        )}
      />
      <Box>
        <RoundedBox
          withShadow={false}
          render={() => (
            <ResponsiveContext.Consumer>
              {size => (
                <Box
                  pad="large"
                  direction={size === 'small' ? 'column' : 'row'}
                  width="100vw"
                  gap="medium"
                >
                  <ContactSection
                    id="home.write-to-us"
                    defaultMessage="Write to us"
                    rows={[
                      {
                        text: companyName,
                        link: companySettings.helpUrl || companyUrl,
                      },
                      companySettings.address,
                      companySettings.city
                        ? `${companySettings.city}, ${companySettings.state} ${companySettings.zip}`
                        : null,
                    ]}
                  />
                  <ContactSection
                    id="home.call-us"
                    defaultMessage="Contact us"
                    rows={[
                      companyContactInfo.phone,
                      companyContactInfo.serviceHours,
                      companyContactInfo.email,
                    ]}
                  />
                </Box>
              )}
            </ResponsiveContext.Consumer>
          )}
        />
      </Box>
    </LogoBox>
  );
};

Home.propTypes = {
  onRequestForm: PropTypes.func.isRequired,
  onExisting: PropTypes.func.isRequired,
  companyName: PropTypes.string.isRequired,
  companySettings: PropTypes.shape({
    address: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    zip: PropTypes.string,
  }).isRequired,
  companyContactInfo: PropTypes.shape({
    phone: PropTypes.string,
    serviceHours: PropTypes.string,
  }).isRequired,
  companyUrl: PropTypes.string.isRequired,
};

export default Home;
