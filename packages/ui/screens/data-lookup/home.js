/* eslint-disable react/no-array-index-key */

import React from 'react';
import PropTypes from 'prop-types';
import {Box, ResponsiveContext, Text} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import LogoBox from '../../components/data-lookup/logo-box';
import ExternalLink from '../../components/external-link';
import {
  ONBOARDING_LANDING,
  ONBOARDING_DATA_REQUEST,
  ONBOARDING_CONTACT_SECTIION,
} from '../../components/onboarding/no-account-steps';

function ContactSection({id, rows}) {
  return (
    <Box basis="50%" wrap>
      <FormattedText
        id={id}
        size="large"
        color="dark-1"
        weight={500}
        margin={{bottom: 'small'}}
      />
      {rows.map((row, i) => {
        if (!row || (typeof row === 'object' && !row.text)) {
          return null;
        }

        if (row && row.text) {
          return (
            <ExternalLink href={row.link}>
              <Text key={i} wordBreak="break-all">
                {row.text}
              </Text>
            </ExternalLink>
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
  rows: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({link: PropTypes.string, text: PropTypes.string}),
    ]),
  ).isRequired,
};

const Home = ({
  companyName,
  onRequestForm,
  onDoNotSell,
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
          <Box
            pad="large"
            gap="medium"
            className={ONBOARDING_LANDING.className}
          >
            <FormattedText
              id="home.title"
              values={{
                companyName,
              }}
              size="2em"
              weight="bold"
            />
            <FormattedText
              id="home.subtitle"
              size="large"
              color="dark-2"
              margin={{bottom: 'medium'}}
            />

            <Button
              primary
              onClick={onRequestForm}
              label={<FormattedText id="home.btn.request" color="light-1" />}
              className={ONBOARDING_DATA_REQUEST.className}
            />
            <Button
              primary
              onClick={onDoNotSell}
              label={
                <FormattedText id="home.btn.do-not-sell" color="light-1" />
              }
            />
            <Button
              onClick={onExisting}
              color="dark-4"
              label={<FormattedText id="home.btn.existing" color="dark-2" />}
            />
          </Box>
        )}
      />
      <Box>
        <RoundedBox
          withShadow={false}
          className={ONBOARDING_CONTACT_SECTIION.className}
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
                    rows={[
                      {
                        text: companyName,
                        link: companySettings.helpUrl || companyUrl,
                      },
                      companySettings.address,
                      companySettings.city
                        ? `${companySettings.city}, ${companySettings.state} ${companySettings.zip}`
                        : null,
                      {
                        text: companyContactInfo.email,
                        link: `mailto:${companyContactInfo.email}`,
                      },
                    ]}
                  />
                  <ContactSection
                    id="home.call-us"
                    rows={[
                      companyContactInfo.phone,
                      companyContactInfo.serviceHours,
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
  onDoNotSell: PropTypes.func.isRequired,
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
