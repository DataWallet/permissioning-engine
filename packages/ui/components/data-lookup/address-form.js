import React, {forwardRef} from 'react';
import styled from 'styled-components';
import {Box, Text} from 'grommet';
import PropTypes from 'prop-types';

import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';
import FormField from '../form-field';
import Add from './add';

const FieldGroup = styled(Box)`
  div:nth-child(1):focus-within {
    z-index: 1;
  }

  div:nth-child(1) input {
    border-radius: 10px 10px 0 0;
    margin-bottom: -2px;
  }

  div:nth-child(2) input {
    border-radius: 0 0 10px 10px;
  }
`;

const AddressFields = ({address, error, changeAddress, onRemove, ...props}) => (
  <Box {...props}>
    <FieldGroup margin={{bottom: 'small'}}>
      <FormField
        placeholder="Address line 1"
        value={address.line1 || ''}
        error={Boolean(error)}
        onChange={changeAddress('line1')}
        onRemove={onRemove}
      />
      <FormField
        placeholder="Address line 2"
        value={address.line2 || ''}
        error={Boolean(error)}
        onChange={changeAddress('line2')}
      />
    </FieldGroup>

    <Box direction="row">
      <FormField
        fill
        placeholder="State"
        value={address.state || ''}
        error={Boolean(error)}
        onChange={changeAddress('state')}
        margin={{right: 'medium'}}
      />
      <FormField
        fill
        placeholder="Zip"
        value={address.zip || ''}
        error={Boolean(error)}
        onChange={changeAddress('zip')}
      />
    </Box>

    {error && typeof error === 'string' && (
      <Text color="red" margin={{left: 'small', top: 'small'}}>
        {error}
      </Text>
    )}
  </Box>
);

const addressType = PropTypes.shape({
  line1: PropTypes.string,
  line2: PropTypes.string,
  state: PropTypes.string,
  zip: PropTypes.string,
});

AddressFields.propTypes = {
  address: addressType.isRequired,
  error: PropTypes.bool,
  changeAddress: PropTypes.func.isRequired,
  onRemove: PropTypes.func,
};

AddressFields.defaultProps = {
  error: false,
  onRemove: null,
};

const AddressForm = ({addresses, errors, setAddresses, readOnly}) => {
  function addAddress() {
    setAddresses(prevAddresses => prevAddresses.concat({}));
  }

  function removeAddress(index) {
    setAddresses(prevAddresses => prevAddresses.filter((_, i) => i !== index));
  }

  function changeAddress(index) {
    return key => e => {
      const {value} = e.target;
      setAddresses(prevAddresses => {
        const changedList = prevAddresses.slice();
        const changedAddress = {...changedList[index]};
        changedList[index] = changedAddress;
        changedAddress[key] = value;
        return changedList;
      });
    };
  }

  return (
    <RoundedBox
      withShadow={false}
      render={() => (
        <Box width="606px">
          {readOnly.length === 0 && (
            <Box pad="large">
              <Box direction="row" align="center" margin={{bottom: 'small'}}>
                <FormattedText
                  id="address.title"
                  defaultMessage="Address"
                  size="21px"
                  weight={500}
                />
                <FormattedText
                  id="address.optional"
                  defaultMessage="(optional)"
                  size="21px"
                  color="dark-2"
                  weight={500}
                  margin={{left: 'small'}}
                />
              </Box>

              <FormattedText
                id="address.subtitle"
                defaultMessage="We’ll compare your verified contact details against the addresses you provide, to verify you are eligible to submit a data request."
                size="14px"
                color="dark-2"
              />
            </Box>
          )}

          {addresses.map((address, i) =>
            i < readOnly.length ? null : (
              <Box
                key={`address-${i + 1}`}
                pad="large"
                border={{side: 'top', color: 'dark-4'}}
              >
                <AddressFields
                  address={address}
                  error={errors[i]}
                  changeAddress={changeAddress(i)}
                  onRemove={i > 0 ? () => removeAddress(i) : null}
                />
              </Box>
            ),
          )}

          <Box pad="large" border={{side: 'top', color: 'dark-4'}}>
            <Add onClick={addAddress} label="Add another address" />
          </Box>
        </Box>
      )}
    />
  );
};

AddressForm.defaultProps = {
  errors: [],
  readOnly: [],
};

AddressForm.propTypes = {
  addresses: PropTypes.arrayOf(addressType).isRequired,
  errors: PropTypes.arrayOf(PropTypes.bool),
  setAddresses: PropTypes.func.isRequired,
  readOnly: PropTypes.arrayOf(PropTypes.string),
};

export default forwardRef((props, ref) => (
  <div ref={ref}>
    <AddressForm {...props} />
  </div>
));
