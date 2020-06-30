import React, {useMemo} from 'react';
import PropTypes from 'prop-types';
import isURL from 'validator/lib/isURL';
import isEmail from 'validator/lib/isEmail';
import {Box, RadioButtonGroup} from 'grommet';
import styled, {keyframes, css} from 'styled-components';
import {BANNER_LOCATIONS} from '@datawallet/constants/ccpa';
import FormattedText from '../../../components/formatted-text';
import Checkbox from '../../../components/check-box';
import FormField from '../../../components/form-field';
import RadioButton from '../../../components/radio-button';
import {COMPANY_SETTINGS_KEY_LABEL_MAP} from '../versions/constants';

// apparently npm's 'validator' doesn't have that??
const isPhoneNumber = str =>
  typeof str === 'string'
    ? /^[+]*[(]{0,1}\d{1,4}[)]{0,1}[-\s./\d]*$/.test(str)
    : false;

const isState = str =>
  typeof str === 'string' ? /^[^\d]{2,}$/.test(str) : false;

const isZip = str => (typeof str === 'string' ? /^\d+-?\d+$/.test(str) : false);

const highlight = keyframes`
  0% {
    background: #fff;
  }
  50% {
    background: #fffbdd;
  }
  100% {
    background: #fff;
  }
`;
const animationFragment = css`
  animation: ${highlight} 1s linear;
  animation-iteration-count: 1;
`;

const HighlighteableBox = styled(Box)`
  ${p => (p.highlighted ? animationFragment : '')};
`;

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
  bannerLocation,
  onInputChange,
  doNotSellDisabled,
  rectifyEnabled,
  onDoNotSellChange,
  onRectifyChange,
  fetching,
  highlightedSection,
}) {
  return (
    <Box gap="large" pad={{vertical: 'medium'}}>
      <HighlighteableBox
        gap="medium"
        highlighted={highlightedSection === 'company-information'}
        pad={{horizontal: 'large', vertical: 'medium'}}
      >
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
          error={useMemo(
            () =>
              homePageUrl && !isURL(homePageUrl)
                ? `Invalid ${COMPANY_SETTINGS_KEY_LABEL_MAP.homePageUrl} URL`
                : null,
            [homePageUrl],
          )}
        />
        <FormField
          placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.privacyUrl}
          value={privacyUrl}
          name="privacyUrl"
          disabled={fetching}
          onChange={onInputChange}
          flex="grow"
          error={useMemo(
            () =>
              privacyUrl && !isURL(privacyUrl)
                ? `Invalid ${COMPANY_SETTINGS_KEY_LABEL_MAP.privacyUrl} URL`
                : null,
            [privacyUrl],
          )}
        />
      </HighlighteableBox>
      <HighlighteableBox
        gap="medium"
        highlighted={highlightedSection === 'contact-information'}
        pad={{horizontal: 'large', vertical: 'medium'}}
      >
        <FormattedText
          id="account-settings.contact-info"
          defaultMessage="Contact Information"
          size="large"
          weight={500}
        />
        <Box direction="row" gap="medium">
          <Box flex="grow" gap="medium">
            <FormField
              placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.phone}
              value={phone}
              name="phone"
              disabled={fetching}
              onChange={onInputChange}
              flex={{grow: 0}}
              error={useMemo(
                () =>
                  phone && !isPhoneNumber(phone)
                    ? `Invalid ${COMPANY_SETTINGS_KEY_LABEL_MAP.phone}`
                    : null,
                [phone],
              )}
            />
          </Box>
          <Box flex="grow" gap="medium">
            <FormField
              placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.serviceHours}
              value={serviceHours}
              name="serviceHours"
              disabled={fetching}
              onChange={onInputChange}
              flex={{grow: 0}}
              error={null} // no-validation
            />
          </Box>
        </Box>
        <Box direction="column" gap="medium">
          <FormField
            placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.email}
            value={email}
            name="email"
            disabled={fetching}
            onChange={onInputChange}
            flex="grow"
            error={useMemo(
              () =>
                email && !isEmail(email)
                  ? `Invalid ${COMPANY_SETTINGS_KEY_LABEL_MAP.email}`
                  : null,
              [email],
            )}
          />
          <FormField
            placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.helpUrl}
            value={helpUrl}
            name="helpUrl"
            disabled={fetching}
            onChange={onInputChange}
            flex="grow"
            error={useMemo(
              () =>
                helpUrl && !isURL(helpUrl)
                  ? `Invalid ${COMPANY_SETTINGS_KEY_LABEL_MAP.helpUrl} URL`
                  : null,
              [helpUrl],
            )}
          />
        </Box>
      </HighlighteableBox>
      <HighlighteableBox
        gap="medium"
        highlighted={highlightedSection === 'address'}
        pad={{horizontal: 'large', vertical: 'medium'}}
      >
        <FormattedText
          id="account-settings.company-info"
          defaultMessage="Mailing address"
          size="large"
          weight={500}
          error={null} // no-validation
        />
        <FormField
          placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.address}
          value={address}
          name="address"
          disabled={fetching}
          onChange={onInputChange}
          error={null} // no-validation
        />
        <FormField
          placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.city}
          value={city}
          name="city"
          disabled={fetching}
          onChange={onInputChange}
          error={null} // no-validation
        />
        <Box direction="row" gap="medium">
          <Box gap="medium" flex="grow">
            <FormField
              placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.state}
              value={state}
              name="state"
              disabled={fetching}
              onChange={onInputChange}
              flex={{grow: 0}}
              error={useMemo(
                () =>
                  state && !isState(state)
                    ? `Invalid ${COMPANY_SETTINGS_KEY_LABEL_MAP.state}`
                    : null,
                [state],
              )}
            />
          </Box>
          <Box gap="medium" flex="grow">
            <FormField
              placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.zip}
              value={zip}
              name="zip"
              disabled={fetching}
              onChange={onInputChange}
              flex={{grow: 0}}
              error={useMemo(
                () =>
                  zip && !isZip(zip)
                    ? `Invalid ${COMPANY_SETTINGS_KEY_LABEL_MAP.zip}`
                    : null,
                [zip],
              )}
            />
          </Box>
        </Box>
      </HighlighteableBox>
      <HighlighteableBox
        gap="medium"
        highlighted={highlightedSection === 'do-not-sell'}
        pad={{horizontal: 'large', vertical: 'medium'}}
      >
        <FormattedText
          id="account-settings.do-not-sell.title"
          defaultMessage="Select whether you're selling your customer data or not"
          size="large"
          weight={500}
        />
        <FormattedText
          id="account-settings.do-not-sell.section"
          defaultMessage={`When enabled, your customers can submit "Do not sell" requests. When disabled, customers will not be able to submit such requests.`}
          size="medium"
        />
        <Box
          direction="row"
          align="center"
          gap="medium"
          onClick={onDoNotSellChange}
        >
          <Checkbox
            onChange={onDoNotSellChange}
            checked={!doNotSellDisabled}
            color="primary"
            size="21px"
          />
          <FormattedText
            id={`account-settings.do-not-sell.${
              doNotSellDisabled ? 'unchecked' : 'checked'
            }`}
            defaultMessage={
              doNotSellDisabled
                ? 'Do not sell requests are disabled'
                : 'Do not sell requests are enabled'
            }
            size="medium"
            color={!doNotSellDisabled ? '' : 'dark-2'}
          />
        </Box>
      </HighlighteableBox>
      <HighlighteableBox
        gap="medium"
        highlighted={highlightedSection === 'rectify'}
        pad={{horizontal: 'large', vertical: 'medium'}}
      >
        <FormattedText
          id="account-settings.rectify.title"
          defaultMessage="Select whether you want Data Rectification features"
          size="large"
          weight={500}
        />
        <FormattedText
          id="account-settings.rectify.section"
          defaultMessage={`When enabled, your customers can submit "Data Rectification" requests. When disabled, customers will not be able to submit such requests.`}
          size="medium"
        />
        <Box
          direction="row"
          align="center"
          gap="medium"
          onClick={onRectifyChange}
        >
          <Checkbox
            onChange={onRectifyChange}
            checked={rectifyEnabled}
            color="primary"
            size="21px"
          />
          <FormattedText
            id={`account-settings.rectify.${
              rectifyEnabled ? 'checked' : 'unchecked'
            }`}
            defaultMessage={
              rectifyEnabled
                ? 'Rectification requests are enabled'
                : 'Rectification requests are disabled'
            }
            size="medium"
            color={rectifyEnabled ? '' : 'dark-2'}
          />
        </Box>
      </HighlighteableBox>
      <HighlighteableBox
        gap="medium"
        highlighted={highlightedSection === 'bannerLocation'}
        pad={{horizontal: 'large', vertical: 'medium'}}
      >
        <FormattedText
          id="account-settings.compliance-banner.title"
          defaultMessage="Notice at collection banner location"
          size="large"
          weight={500}
        />
        <FormattedText
          id="account-settings.compliance-banner.section"
          defaultMessage="Select in which region of the world the compliance banner will show on your website."
          size="medium"
        />
        <RadioButtonGroup
          name="bannerLocation"
          options={[
            {
              id: 'account-settings.banner-location.nowhere',
              value: BANNER_LOCATIONS.NOWHERE,
            },
            {
              id: 'account-settings.banner-location.ca',
              value: BANNER_LOCATIONS.CA,
            },
            {
              id: 'account-settings.banner-location.us',
              value: BANNER_LOCATIONS.US,
            },
            {
              id: 'account-settings.banner-location.worldwide',
              value: BANNER_LOCATIONS.WORLDWIDE,
            },
          ]}
          value={bannerLocation}
          onChange={onInputChange}
        >
          {(option, {checked}) => (
            <Box
              direction="row"
              pad={{vertical: 'medium'}}
              gap="medium"
              align="center"
              onClick={() =>
                onInputChange({
                  target: {name: 'bannerLocation', value: option.value},
                })
              }
            >
              <RadioButton
                color="primary"
                checked={checked}
                onSelect={onInputChange}
                size="21px"
              />
              <FormattedText
                id={option.id}
                defaultMessage={option.value}
                color={checked ? '' : 'dark-2'}
              />
              {option.value === BANNER_LOCATIONS.NOWHERE && checked && (
                <FormattedText
                  id="account-settings.banner-location.disclaimer"
                  defaultMessage="(You will not be CCPA compliant unless you show your own compliance banner)"
                  color="alert"
                />
              )}
            </Box>
          )}
        </RadioButtonGroup>
      </HighlighteableBox>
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
  bannerLocation: '',
  doNotSellDisabled: false,
  rectifyEnabled: false,
  highlightedSection: null,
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
  bannerLocation: PropTypes.string,
  doNotSellDisabled: PropTypes.bool,
  rectifyEnabled: PropTypes.bool,
  onInputChange: PropTypes.func.isRequired,
  onDoNotSellChange: PropTypes.func.isRequired,
  onRectifyChange: PropTypes.func.isRequired,
  fetching: PropTypes.bool.isRequired,
  highlightedSection: PropTypes.string,
};
