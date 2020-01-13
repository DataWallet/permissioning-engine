import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Keyboard} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import FormField from '../../components/form-field';
import LogoBox from '../../components/data-lookup/logo-box';

const ExistingRequest = ({
  loading,
  error,
  onCancel,
  onContinue,
  prevEmail,
  companyUrl,
}) => {
  const [email, setEmail] = useState(prevEmail);

  return (
    <LogoBox companyUrl={companyUrl}>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="existing.title"
              defaultMessage="To view your data request, enter your primary email address"
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />
            <FormattedText
              id="existing.subtitle"
              defaultMessage="We’ll email you a secure link to access your data request."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => (
          <Keyboard onEnter={() => onContinue(email)}>
            <Box>
              <Box
                pad="large"
                border={{side: 'horizontal', color: 'light-2', size: '1px'}}
              >
                <FormField
                  error={error}
                  placeholder="Primary email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </Box>

              <Box direction="row" justify="end" pad="large">
                <Button
                  outline
                  disabled={loading}
                  onClick={onCancel}
                  width="100px"
                  margin={{right: 'medium'}}
                  label={
                    <FormattedText
                      id="existing.btn.cancel"
                      defaultMessage="Cancel"
                    />
                  }
                />

                <Button
                  primary
                  disabled={!email || loading}
                  onClick={() => onContinue(email)}
                  width="100px"
                  label={
                    <FormattedText
                      id="existing.btn.continue"
                      defaultMessage="Continue"
                      color="light-1"
                    />
                  }
                />
              </Box>
            </Box>
          </Keyboard>
        )}
      />
    </LogoBox>
  );
};

ExistingRequest.propTypes = {
  error: PropTypes.string,
  loading: PropTypes.bool,
  onCancel: PropTypes.func.isRequired,
  onContinue: PropTypes.func.isRequired,
  prevEmail: PropTypes.string,
  companyUrl: PropTypes.string.isRequired,
};

ExistingRequest.defaultProps = {
  error: null,
  loading: false,
  prevEmail: '',
};

export default ExistingRequest;
