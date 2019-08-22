import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import FormField from '../../components/form-field';
import LogoBox from '../../components/data-lookup/logo-box';

const ExistingRequest = ({onCancel, onContinue}) => {
  const [email, setEmail] = useState('');

  return (
    <LogoBox>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="existing.title"
              defaultMessage="To view your data lookup, enter your primary email address"
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />
            <FormattedText
              id="existing.subtitle"
              defaultMessage="We’ll email you a secure link to access your data lookup."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => (
          <Box pad="large">
            <FormField
              placeholder="Primary email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              margin={{bottom: 'medium'}}
            />

            <Box direction="row" justify="end">
              <Button
                onClick={onCancel}
                color="white"
                border
                width={null}
                margin={{right: 'medium'}}
                label={
                  <FormattedText id="wait.btn.cancel" defaultMessage="Cancel" />
                }
              />

              <Button
                primary
                onClick={() => onContinue(email)}
                label={
                  <FormattedText
                    id="existing.btn.continue"
                    defaultMessage="Continue"
                  />
                }
              />
            </Box>
          </Box>
        )}
      />
    </LogoBox>
  );
};

ExistingRequest.propTypes = {
  onCancel: PropTypes.func.isRequired,
  onContinue: PropTypes.func.isRequired,
};

export default ExistingRequest;
