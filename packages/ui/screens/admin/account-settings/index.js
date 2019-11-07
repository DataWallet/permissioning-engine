import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import Content from '../../../components/permissioning-app/content';
import RoundedBox from '../../../components/rounded-box';
import Form from './form';

export default function AccountSettings({
  form,
  onInputChange,
  onSubmit,
  fetching,
}) {
  return (
    <Content>
      <RoundedBox
        render={() => (
          <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
            <Box direction="row" justify="between">
              <FormattedText
                id="account-settings.title"
                defaultMessage="Settings"
                size="xxlarge"
                weight={500}
              />
              <Box width="94px">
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
            <Form {...form} onInputChange={onInputChange} fetching={fetching} />
          </Box>
        )}
        contentBoxStyle={{width: 'large'}}
      />
    </Content>
  );
}

AccountSettings.propTypes = {
  onInputChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  form: PropTypes.shape({
    name: PropTypes.string,
    phone: PropTypes.string,
    hours: PropTypes.string,
    address: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    zip: PropTypes.string,
  }).isRequired,
  fetching: PropTypes.bool.isRequired,
};
