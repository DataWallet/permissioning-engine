import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import FormField from '../../components/form-field';

const CheckPhone = ({error, loading, phone, onResend, onCancel, onConfirm}) => {
  const [code, setCode] = useState('');
  const phoneEnd = phone.slice(-2);

  return (
    <Box width="606px" alignSelf="center">
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="phonecode.title"
              defaultMessage="We’ve texted you a verification code."
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />
            <FormattedText
              id="phonecode.subtitle"
              defaultMessage={`Please check your phone with number ending in ${phoneEnd} for a six-digit code and enter it in the box below to log in.`}
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => (
          <Box>
            <Box
              pad="large"
              border={{side: 'horizontal', color: 'light-2', size: '1px'}}
            >
              <FormField
                placeholder="Enter code"
                value={code}
                error={error}
                onChange={e => setCode(e.target.value)}
              />

              {error && (
                <Text color="red" margin={{left: 'small', top: 'small'}}>
                  The entered code is incorrect
                </Text>
              )}

              <Text
                color={loading ? 'dark-2' : 'primary'}
                onClick={onResend}
                margin={{left: 'small', top: 'medium'}}
                style={{
                  cursor: 'pointer',
                  pointerEvents: loading ? 'none' : 'initial',
                }}
              >
                Resend code
              </Text>
            </Box>

            <Box direction="row" justify="end" pad="large">
              <Button
                outline
                onClick={onCancel}
                width="100px"
                margin={{right: 'medium'}}
                label={
                  <FormattedText
                    id="phone.btn.cancel"
                    defaultMessage="Cancel"
                  />
                }
              >
                Cancel
              </Button>

              <Button
                primary
                disabled={loading}
                onClick={() => onConfirm(code)}
                width="100px"
                label={
                  <FormattedText
                    id="phone.btn.confirm"
                    defaultMessage="Confirm"
                    color="light-1"
                  />
                }
              />
            </Box>
          </Box>
        )}
      />
    </Box>
  );
};

CheckPhone.propTypes = {
  error: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  phone: PropTypes.string.isRequired,
  onResend: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
};

export default CheckPhone;
