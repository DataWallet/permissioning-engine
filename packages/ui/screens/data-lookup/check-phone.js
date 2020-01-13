import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import FormField from '../../components/form-field';

const CheckPhone = ({error, loading, phone, onResend, onCancel, onConfirm}) => {
  const [code, setCode] = useState('');

  return (
    <Box width="606px" alignSelf="center" pad={{horizontal: 'large'}}>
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
              defaultMessage="Please check your phone with number {phone} for a six-digit code and enter it in the box below to authenticate this phone number."
              values={{phone}}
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
              <Box pad={{top: 'small'}} align="start">
                <Button
                  plain
                  onClick={onResend}
                  label={
                    <Text
                      color={loading ? 'dark-2' : 'primary'}
                      onClick={onResend}
                      style={{
                        cursor: 'pointer',
                        pointerEvents: loading ? 'none' : 'initial',
                      }}
                    >
                      {loading ? 'Sending…' : 'Resend code'}
                    </Text>
                  }
                />
              </Box>
            </Box>

            <Box direction="row" justify="end" pad="large">
              <Button
                outline
                onClick={onCancel}
                width="100px"
                margin={{right: 'medium'}}
                label={
                  <FormattedText
                    id="phonecode.btn.cancel"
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
                    id="phonecode.btn.confirm"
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

CheckPhone.defaultProps = {
  loading: false,
  error: false,
};

CheckPhone.propTypes = {
  error: PropTypes.bool,
  loading: PropTypes.bool,
  phone: PropTypes.string.isRequired,
  onResend: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
};

export default CheckPhone;
