import React, {forwardRef} from 'react';
import styled from 'styled-components';
import {Box} from 'grommet';
import PropTypes from 'prop-types';

import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';
import FormField from '../form-field';

const FieldGroup = styled(Box)`
  div:focus-within,
  div:hover {
    z-index: 2;
  }

  div:nth-child(1) {
    z-index: 1;
    input {
      border-radius: 10px 10px 0 0;
    }
  }

  div:nth-child(2) input {
    border-radius: 0;
    margin-bottom: -2px;
    margin-top: -2px;
  }

  div:nth-child(3) {
    z-index: 1;
    input {
      border-radius: 0 0 10px 10px;
    }
  }
`;

const IdentityForm = ({identity, errors, setIdentity}) => {
  function changeIdentity(key) {
    return e => {
      const {value} = e.target;
      setIdentity(prevIdentity => ({
        ...prevIdentity,
        [key]: value,
      }));
    };
  }

  return (
    <RoundedBox
      withShadow={false}
      render={() => (
        <Box width="606px">
          <Box pad="large">
            <Box direction="row" align="center" margin={{bottom: 'small'}}>
              <FormattedText
                id="identity.title"
                defaultMessage="Identity"
                size="21px"
                weight={500}
              />
            </Box>

            <FormattedText
              id="identity.subtitle"
              defaultMessage="We’ll compare your verified contact details to verify you are eligible to submit a data request."
              size="14px"
              color="dark-2"
            />
          </Box>
          <Box pad="large" border={{side: 'top', color: 'dark-4'}}>
            <FieldGroup margin={{bottom: 'small'}}>
              <FormField
                placeholder="First Name"
                value={identity.firstName || ''}
                error={Boolean(errors.firstName)}
                onChange={changeIdentity('firstName')}
              />
              <FormField
                placeholder="Middle Name(s) (Optional)"
                value={identity.middleNames || ''}
                onChange={changeIdentity('middleNames')}
              />
              <FormField
                placeholder="Last Name"
                value={identity.lastName || ''}
                error={Boolean(errors.lastName)}
                onChange={changeIdentity('lastName')}
              />
            </FieldGroup>
            {Object.values(errors).some(Boolean) && (
              <Box pad={{left: 'small'}}>
                <FormattedText
                  id="identity.error"
                  defaultMessage="Both your first name and last name are required."
                  color="alert"
                />
              </Box>
            )}
          </Box>
        </Box>
      )}
    />
  );
};

IdentityForm.defaultProps = {
  errors: {
    firstName: null,
    lastName: null,
  },
};

IdentityForm.propTypes = {
  identity: PropTypes.shape({
    firstName: PropTypes.string,
    middleNames: PropTypes.string,
    lastName: PropTypes.string,
  }).isRequired,
  errors: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string,
  }),
  setIdentity: PropTypes.func.isRequired,
};

export default forwardRef((props, ref) => (
  <div ref={ref}>
    <IdentityForm {...props} />
  </div>
));
