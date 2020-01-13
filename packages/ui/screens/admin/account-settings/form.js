import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';

export default function Form({
  companyName,
  homePageUrl,
  phone,
  email,
  serviceHours,
  helpUrl,
  address,
  city,
  state,
  zip,
  onInputChange,
  fetching,
}) {
  return (
    <Box gap="large">
      <Box gap="medium">
        <FormattedText
          id="account-settings.company-info"
          defaultMessage="Company Information"
          size="large"
          weight={500}
        />
        <FormField
          placeholder="Company name"
          value={companyName}
          disabled
          onChange={onInputChange}
        />
        <FormField
          placeholder="Home page"
          value={homePageUrl}
          name="homePageUrl"
          disabled={fetching}
          onChange={onInputChange}
          flex="grow"
        />
      </Box>
      <Box gap="medium">
        <FormattedText
          id="account-settings.contact-info"
          defaultMessage="Contact Information"
          size="large"
          weight={500}
        />
        <Box direction="row" gap="medium">
          <FormField
            placeholder="Customer contact phone"
            value={phone}
            name="phone"
            disabled={fetching}
            onChange={onInputChange}
            flex="grow"
          />
          <FormField
            placeholder="Customer service hours"
            value={serviceHours}
            disabled={fetching}
            name="serviceHours"
            onChange={onInputChange}
            flex="grow"
          />
        </Box>
        <Box direction="column" gap="medium">
          <FormField
            placeholder="Customer contact email"
            value={email}
            name="email"
            disabled={fetching}
            onChange={onInputChange}
            flex="grow"
          />
          <FormField
            placeholder="Help page"
            value={helpUrl}
            name="helpUrl"
            disabled={fetching}
            onChange={onInputChange}
            flex="grow"
          />
        </Box>
      </Box>
      <Box gap="medium" pad={{top: 'small'}}>
        <FormattedText
          id="account-settings.company-info"
          defaultMessage="Mailing address"
          size="large"
          weight={500}
        />
        <FormField
          placeholder="Street / PO Box Address"
          disabled={fetching}
          value={address}
          name="address"
          onChange={onInputChange}
        />
        <FormField
          placeholder="City"
          value={city}
          name="city"
          disabled={fetching}
          onChange={onInputChange}
        />
        <Box direction="row" gap="medium">
          <FormField
            placeholder="State"
            value={state}
            disabled={fetching}
            name="state"
            onChange={onInputChange}
            flex={{grow: 1}}
          />
          <FormField
            placeholder="ZIP"
            value={zip}
            name="zip"
            disabled={fetching}
            onChange={onInputChange}
            flex={{grow: 1}}
          />
        </Box>
      </Box>
    </Box>
  );
}

Form.defaultProps = {
  companyName: '',
  phone: '',
  serviceHours: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  homePageUrl: '',
  email: '',
  helpUrl: '',
};

Form.propTypes = {
  companyName: PropTypes.string,
  phone: PropTypes.string,
  serviceHours: PropTypes.string,
  address: PropTypes.string,
  city: PropTypes.string,
  state: PropTypes.string,
  zip: PropTypes.string,
  homePageUrl: PropTypes.string,
  email: PropTypes.string,
  helpUrl: PropTypes.string,
  onInputChange: PropTypes.func.isRequired,
  fetching: PropTypes.bool.isRequired,
};
