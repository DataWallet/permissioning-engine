import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import Content from '../../../components/permissioning-app/content';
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
  onInputChange,
  onSubmit,
  fetching,
  highlightedSection,
}) {
  return (
    <Content>
      <RoundedBox
        className={ONBOARDING_SETTINGS_FORM_STEP.className}
        render={() => (
          <Box gap="large">
            <Box
              direction="row"
              justify="between"
              pad={{horizontal: 'large', top: 'large'}}
            >
              <FormattedText
                id="account-settings.title"
                defaultMessage="Settings"
                size="xxlarge"
                weight={500}
              />
              <Box
                width="94px"
                className={ONBOARDING_SETTINGS_SAVE_STEP.className}
              >
                <Button
                  primary
                  onClick={onSubmit}
                  label={
                    <FormattedText
                      id="account-settings.save-btn"
                      defaultMessage="Save"
                      color="light-1"
                    />
                  }
                />
              </Box>
            </Box>
            <Form
              companyName={companyName}
              customSubdomain={customSubdomain}
              {...form}
              onInputChange={onInputChange}
              fetching={fetching}
              highlightedSection={highlightedSection}
            />
          </Box>
        )}
        contentBoxStyle={{width: 'large'}}
      />
    </Content>
  );
}

AccountSettings.defaultProps = {
  companyName: '',
  customSubdomain: '',
  highlightedSection: null,
};

AccountSettings.propTypes = {
  onInputChange: PropTypes.func.isRequired,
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
  }).isRequired,
  fetching: PropTypes.bool.isRequired,
  companyName: PropTypes.string,
  customSubdomain: PropTypes.string,
  highlightedSection: PropTypes.string,
};
