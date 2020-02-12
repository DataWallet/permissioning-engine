import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import {COMPANY_SETTINGS_KEY_LABEL_MAP} from '../versions/constants';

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
  privacyUrl,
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
          placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.name}
          value={companyName}
          name="companyName"
          disabled
          onChange={onInputChange}
        />
        <FormField
          placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.homePageUrl}
          value={homePageUrl}
          name="homePageUrl"
          disabled={fetching}
          onChange={onInputChange}
          flex="grow"
        />
        <FormField
          placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.privacyUrl}
          value={privacyUrl}
          name="privacyUrl"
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
            placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.phone}
            value={phone}
            name="phone"
            disabled={fetching}
            onChange={onInputChange}
            flex="grow"
          />
          <FormField
            placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.serviceHours}
            value={serviceHours}
            name="serviceHours"
            disabled={fetching}
            onChange={onInputChange}
            flex="grow"
          />
        </Box>
        <Box direction="column" gap="medium">
          <FormField
            placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.email}
            value={email}
            name="email"
            disabled={fetching}
            onChange={onInputChange}
            flex="grow"
          />
          <FormField
            placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.helpUrl}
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
          placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.address}
          value={address}
          name="address"
          disabled={fetching}
          onChange={onInputChange}
        />
        <FormField
          placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.city}
          value={city}
          name="city"
          disabled={fetching}
          onChange={onInputChange}
        />
        <Box direction="row" gap="medium">
          <FormField
            placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.state}
            value={state}
            name="state"
            disabled={fetching}
            onChange={onInputChange}
            flex={{grow: 1}}
          />
          <FormField
            placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.zip}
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
  privacyUrl: '',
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
  privacyUrl: PropTypes.string,
  onInputChange: PropTypes.func.isRequired,
  fetching: PropTypes.bool.isRequired,
};
