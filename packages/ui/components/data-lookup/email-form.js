import React, {forwardRef} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';
import FormField from '../form-field';
import Add from './add';

const EmailForm = ({emails, errors, setEmails, readOnly}) => {
  const [primary, ...otherEmails] = emails;

  function addEmail() {
    setEmails(prevEmails => prevEmails.concat(['']));
  }

  function removeEmail(index) {
    setEmails(prevEmails => prevEmails.filter((_, i) => i !== index));
  }

  function changeEmail(i) {
    return e => {
      const {value} = e.target;
      setEmails(prevEmails => {
        const changed = prevEmails.slice();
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
            <>
              <Box pad="large">
                <FormattedText
                  id="email.title"
                  defaultMessage="Email address"
                  margin={{bottom: 'small'}}
                  size="21px"
                  weight={500}
                />
                <FormattedText
                  id="email.subtitle"
                  defaultMessage="We need your email to check if we have data associated with it. You’ll need to verify each email address you send us."
                  size="14px"
                  color="dark-2"
                />
              </Box>

              <Box
                pad="large"
                background="#e5b3401a"
                border={{side: 'horizontal', color: 'dark-4', size: 'xsmall'}}
              >
                <FormattedText
                  id="email.primary"
                  defaultMessage="Use your primary email to check in on the progress of your request."
                  size="14px"
                  weight={500}
                  color="dark-1"
                  margin={{bottom: 'medium'}}
                />
                <FormField
                  placeholder="Primary Email"
                  value={primary}
                  error={errors[0]}
                  onChange={changeEmail(0)}
                />
              </Box>
            </>
          )}

          {otherEmails.map((email, i) =>
            i < readOnly.length - 1 ? null : (
              <Box
                key={`email-${i + 2}`}
                pad="large"
                border={{side: 'bottom', color: 'dark-4'}}
              >
                <FormField
                  placeholder={`Email address ${i + 2}`}
                  value={email}
                  error={errors[i + 1]}
                  onChange={changeEmail(i + 1)}
                  onRemove={() => removeEmail(i + 1)}
                />
              </Box>
            ),
          )}

          <Box pad="large">
            <Add onClick={addEmail} label="Add another email" />
          </Box>
        </Box>
      )}
    />
  );
};

EmailForm.defaultProps = {
  errors: [],
  readOnly: [],
};

EmailForm.propTypes = {
  emails: PropTypes.arrayOf(PropTypes.string).isRequired,
  errors: PropTypes.arrayOf(
    PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
  ),
  setEmails: PropTypes.func.isRequired,
  readOnly: PropTypes.arrayOf(PropTypes.string),
};

export default forwardRef((props, ref) => (
  <div ref={ref}>
    <EmailForm {...props} />
  </div>
));
