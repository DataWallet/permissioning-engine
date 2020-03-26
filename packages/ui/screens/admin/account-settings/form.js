import React, {useMemo} from 'react';
import PropTypes from 'prop-types';
import isURL from 'validator/lib/isURL';
import isEmail from 'validator/lib/isEmail';
import {Box, Text} from 'grommet';
import styled, {keyframes, css} from 'styled-components';
import {
  NO_ACCOUNT_FRONT_END_URL,
  FRONT_END_URL,
} from '@datawallet/constants/urls';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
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

const UrlLabel = styled.span`
  color: ${p => p.theme.global.colors['dark-3']};
  font-size: 13px;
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
  onInputChange,
  fetching,
  highlightedSection,
  customSubdomain,
}) {
  let frontEndUrls = null;
  if (customSubdomain) {
    frontEndUrls = [
      {
        url: FRONT_END_URL,
        label: 'With account flow',
      },
      {
        url: NO_ACCOUNT_FRONT_END_URL,
        label: 'No account flow',
      },
    ].map(({url, label}) => {
      const urlObject = new URL(url);
      return {
        url: `${urlObject.protocol}//${customSubdomain}.${urlObject.host}`,
        label,
      };
    });
  }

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
        <Box direction="row" gap="small">
          <Box>
            <FormField
              placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.customSubomain}
              value={customSubdomain}
              name="customSubdomain"
              disabled={fetching}
              onChange={onInputChange}
              error={useMemo(() => {
                if (!customSubdomain) {
                  return null;
                }

                if (
                  customSubdomain.indexOf('.') !== -1 ||
                  frontEndUrls.some(({url}) => !isURL(url))
                ) {
                  return 'Invalid subdomain';
                }

                return null;
              }, [customSubdomain, frontEndUrls])}
            />
          </Box>

          {frontEndUrls && (
            <Box justify="start">
              {frontEndUrls.map(({url, label}) => (
                <Box>
                  <UrlLabel>{label}</UrlLabel>
                  <Text>{url}</Text>
                </Box>
              ))}
            </Box>
          )}
        </Box>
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
    </Box>
  );
}

Form.defaultProps = {
  companyName: '',
  customSubdomain: '',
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
  highlightedSection: null,
};

Form.propTypes = {
  companyName: PropTypes.string,
  customSubdomain: PropTypes.string,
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
  highlightedSection: PropTypes.string,
};
