import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import RoundedBox from '../../../components/rounded-box';
import {
  ONBOARDING_SETTINGS_FORM_STEP,
  ONBOARDING_SETTINGS_SAVE_STEP,
} from '../../../components/dashboard/onboarding';
import Form from './form';

export default function AccountSettings({
  form,
  companyName,
  customSubdomain,
  onDoNotSellChange,
  onRectifyChange,
  onInputChange,
  onSubmit,
  fetching,
  highlightedSection,
  dirty,
}) {
  return (
    <RoundedBox
      className={ONBOARDING_SETTINGS_FORM_STEP.className}
      containerBoxStyle={{width: '100%'}}
      render={() => (
        <Box>
          <Box
            direction="row"
            justify="between"
            pad={{horizontal: 'large', top: 'large'}}
          >
            <Box gap="medium">
              <FormattedText
                id="account-settings.title"
                defaultMessage="Settings"
                size="xxlarge"
                weight={500}
              />
            </Box>
            <Box direction="row" gap="medium" align="center">
              {dirty && (
                <Box>
                  <FormattedText
                    id="account-settings.dirty"
                    defaultMessage="You have unsaved changes"
                    color="primary"
                  />
                </Box>
              )}
              <Box
                width="94px"
                className={ONBOARDING_SETTINGS_SAVE_STEP.className}
                direction="row"
                gap="medium"
                align="center"
              >
                <Button
                  primary
                  onClick={onSubmit}
                  label={
                    <FormattedText
                      id="account-settings.save-btn"
                      defaultMessage="Save"
                      color="white"
                    />
                  }
                />
              </Box>
            </Box>
          </Box>
          <Form
            companyName={companyName}
            customSubdomain={customSubdomain}
            {...form}
            onInputChange={onInputChange}
            fetching={fetching}
            highlightedSection={highlightedSection}
            onDoNotSellChange={onDoNotSellChange}
            onRectifyChange={onRectifyChange}
          />
        </Box>
      )}
    />
  );
}

AccountSettings.defaultProps = {
  companyName: '',
  customSubdomain: '',
  highlightedSection: null,
  dirty: false,
};

AccountSettings.propTypes = {
  onInputChange: PropTypes.func.isRequired,
  onDoNotSellChange: PropTypes.func.isRequired,
  onRectifyChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  form: PropTypes.shape({
    homePageUrl: PropTypes.string,
    phone: PropTypes.string,
    email: PropTypes.string,
    serviceHours: PropTypes.string,
    helpUrl: PropTypes.string,
    address: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    zip: PropTypes.string,
    privacyUrl: PropTypes.string,
    bannerLocation: PropTypes.string,
    doNotSellDisabled: PropTypes.bool,
    rectifyEnabled: PropTypes.bool,
  }).isRequired,
  fetching: PropTypes.bool.isRequired,
  companyName: PropTypes.string,
  customSubdomain: PropTypes.string,
  highlightedSection: PropTypes.string,
  dirty: PropTypes.bool,
};
