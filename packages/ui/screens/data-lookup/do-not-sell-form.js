import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import isEmail from 'validator/lib/isEmail';

import Button from '../../components/button';
import RoundedBox from '../../components/rounded-box';
import FormField from '../../components/form-field';
import FormattedText from '../../components/formatted-text';

function validateEmail(email) {
  return !email || isEmail(email)
    ? null
    : 'Please use this Email format: name@example.com';
}

const RequestForm = ({submitting, onSubmit}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);

  function submit() {
    const err = validateEmail(email);
    if (err) {
      setError(err);
    } else {
      onSubmit({email});
    }
  }

  return (
    <Box width="606px" alignSelf="center" pad={{horizontal: 'large'}}>
      <RoundedBox
        withShadow={false}
        render={() => (
          <Box width="606px">
            <>
              <Box pad="large">
                <FormattedText
                  id="email.title"
                  margin={{bottom: 'small'}}
                  size="21px"
                  weight={500}
                />
                <FormattedText
                  id="do-not-sell.subtitle"
                  size="14px"
                  color="dark-2"
                />
              </Box>

              <Box
                pad="large"
                background="#e5b3401a"
                border={{side: 'horizontal', color: 'dark-4', size: 'xsmall'}}
              >
                <FormField
                  placeholder="Email address"
                  value={email}
                  error={error}
                  onChange={e => setEmail(e.target.value)}
                />
              </Box>
              <Button
                primary
                disabled={submitting}
                onClick={submit}
                margin="medium"
                height="4em"
                label={
                  <FormattedText id="request.btn.continue" color="light-1" />
                }
              />
            </>
          </Box>
        )}
      />
    </Box>
  );
};

RequestForm.propTypes = {
  submitting: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default RequestForm;
