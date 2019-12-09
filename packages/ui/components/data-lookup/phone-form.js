import React from 'react';
import {Box} from 'grommet';
import PropTypes from 'prop-types';

import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';
import FormField from '../form-field';
import Add from './add';

const PhoneForm = ({phones, errors, setPhones, readOnly}) => {
  function addPhone() {
    setPhones(prevPhones => prevPhones.concat(['']));
  }

  function removePhone(index) {
    setPhones(prevPhones => prevPhones.filter((_, i) => i !== index));
  }

  function changePhone(i) {
    return e => {
      const {value} = e.target;
      setPhones(prevPhones => {
        const changed = prevPhones.slice();
        changed[i] = value;
        return changed;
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
                  id="phone.title"
                  defaultMessage="Phone number"
                  size="21px"
                  weight="bold"
                />
                <FormattedText
                  id="phone.optional"
                  defaultMessage="(optional)"
                  size="21px"
                  color="dark-2"
                  weight="bold"
                  margin={{left: 'small'}}
                />
              </Box>
              <FormattedText
                id="phone.subtitle"
                defaultMessage="We need your phone number to check if we have data associated with it. You’ll need to verify each phone number you send us."
                size="14px"
                color="dark-2"
              />
            </Box>
          )}

          {phones.map((phone, i) =>
            i < readOnly.length ? null : (
              <Box
                key={`phone-${i + 1}`}
                pad="large"
                border={{side: 'top', color: 'dark-4', size: 'xsmall'}}
              >
                <FormField
                  error={errors[i]}
                  placeholder={
                    phone
                      ? `Phone number ${i ? i + 1 : ''}`
                      : '+1 (555) 555-1234'
                  }
                  value={phone}
                  onChange={changePhone(i)}
                  onRemove={i > 0 ? () => removePhone(i) : null}
                />
              </Box>
            ),
          )}

          <Box
            pad="large"
            border={{side: 'top', color: 'dark-4', size: 'xsmall'}}
          >
            <Add onClick={addPhone} label="Add another phone number" />
          </Box>
        </Box>
      )}
    />
  );
};

PhoneForm.defaultProps = {
  errors: [],
  readOnly: [],
};

PhoneForm.propTypes = {
  phones: PropTypes.arrayOf(PropTypes.string).isRequired,
  errors: PropTypes.arrayOf(PropTypes.bool),
  setPhones: PropTypes.func.isRequired,
  readOnly: PropTypes.arrayOf(PropTypes.string),
};

export default PhoneForm;
