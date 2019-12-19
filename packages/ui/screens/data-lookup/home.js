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
      {rows.map((row, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <Text key={i} color="dark-2" wordBreak="break-all">
          {row}
        </Text>
      ))}
    </Box>
  );
}

ContactSection.propTypes = {
  id: PropTypes.string.isRequired,
  defaultMessage: PropTypes.string.isRequired,
  rows: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const Home = ({
  companyName,
  onRequestForm,
  onExisting,
  companySettings,
  companyContactInfo,
  companyUrl,
}) => {
  return (
    <LogoBox companyUrl={companyUrl}>
      <RoundedBox
        withShadow={false}
        render={() => (
          <Box pad="large">
            <FormattedText
              id="home.title"
              defaultMessage="Your Data and {companyName}"
              values={{
                companyName,
              }}
              margin={{bottom: 'medium'}}
              size="2em"
              weight="bold"
            />
            <FormattedText
              id="home.subtitle1"
              defaultMessage="If you think you might have data with us, you can request us to take a look into our systems to check. You start by authenticating the data you submit for lookup and verification, and  then you can submit a request to download or delete the personal data we may on you."
              size="large"
              color="dark-2"
              margin={{bottom: 'small'}}
            />
            <FormattedText
              id="home.subtitle2"
              defaultMessage="If you’ve made a previous data request, you can check in on its progress too."
              size="large"
              color="dark-2"
              margin={{bottom: 'large'}}
            />

            <Button
              primary
              onClick={onRequestForm}
              margin={{bottom: 'medium'}}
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
                      companyName,
                      companySettings.address,
                      // TODO: handle both email and physical address
                      // `${companySettings.city}, ${companySettings.state} ${companySettings.zip}`,
                    ]}
                  />
                  <ContactSection
                    id="home.call-us"
                    defaultMessage="Call us"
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
