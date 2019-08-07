import React from 'react';
import {Box} from 'grommet';
import PropTypes from 'prop-types';

import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';
import FormField from '../form-field';
import Add from './add';

const PhoneForm = ({phones, errors, setPhones}) => {
  function addPhone() {
    setPhones([...phones, '']);
  }

  function changePhone(i) {
    return e => {
      const changed = [...phones];
      changed[i] = e.target.value;
      setPhones(changed);
    };
  }

  return (
    <RoundedBox
      withShadow={false}
      render={() => (
        <Box width="606px">
          <Box pad="large">
            <FormattedText
              id="phone.title"
              defaultMessage="Phone number"
              margin={{bottom: 'small'}}
              size="21px"
              weight="bold"
            />
            <FormattedText
              id="phone.subtitle"
              defaultMessage="We need your phone number to check if we have data associated with it. You’ll need to verify each phone number you send us."
              size="14px"
              color="dark-2"
            />
          </Box>

          <Box
            pad="large"
            border={{side: 'top', color: 'dark-4', size: 'xsmall'}}
          >
            {phones.map((Phone, i) => (
              <FormField
                error={errors[i]}
                key={`phone-${i + 1}`}
                placeholder={`Phone number ${i ? i + 1 : ''}`}
                value={Phone}
                onChange={changePhone(i)}
                margin={{bottom: 'medium'}}
              />
            ))}

            <Add
              onClick={addPhone}
              label="Add another phone number"
              margin={{top: 'medium'}}
            />
          </Box>
        </Box>
      )}
    />
  );
};

PhoneForm.propTypes = {
  phones: PropTypes.arrayOf(PropTypes.string).isRequired,
  errors: PropTypes.arrayOf(PropTypes.bool).isRequired,
  setPhones: PropTypes.func.isRequired,
};

export default PhoneForm;
