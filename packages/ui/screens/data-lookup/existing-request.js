import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import FormField from '../../components/form-field';
import ChevyLogo from '../../components/data-lookup/chevy-logo';

const ExistingEmail = ({onCancel, onContinue}) => {
  const [email, setEmail] = useState('');

  return (
    <Box
      fill
      direction="row"
      pad={{left: 'xlarge', right: 'large'}}
      justify="around"
    >
      <ChevyLogo />

      <Box width="606px">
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
                >
                  Cancel
                </Button>

                <Button primary onClick={() => onContinue(email)} width={null}>
                  Continue
                </Button>
              </Box>
            </Box>
          )}
        />
      </Box>
    </Box>
  );
};

ExistingEmail.propTypes = {
  onCancel: PropTypes.func.isRequired,
  onContinue: PropTypes.func.isRequired,
};

export default ExistingEmail;
