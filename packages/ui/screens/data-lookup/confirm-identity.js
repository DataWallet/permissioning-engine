import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import Button from '../../components/button';
import FormattedText from '../../components/formatted-text';
import LogoBox from '../../components/data-lookup/logo-box';

import {
  EmailConfirmation,
  PhoneConfirmation,
} from '../../components/data-lookup/confirmation';

const ConfirmIdentity = ({
  emails,
  phones,
  onContinue,
  onResend,
  onConfirm,
  onRemove,
}) => {
  const primaryEmail = emails[0].email;

  const isFullyConfirmed = [
    ...emails.map(e => e.confirmed),
    ...phones.map(p => p.confirmed),
  ].every(Boolean);

  return (
    <LogoBox>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="confirm.title"
              defaultMessage={
                isFullyConfirmed
                  ? 'Looks good! Next we’ll start the lookup process. It can take up to 30 days.'
                  : 'To continue your data lookup please confirm all contact details below'
              }
              margin={{bottom: 'medium'}}
              size="2em"
              weight="bold"
            />
            {isFullyConfirmed && (
              <Button primary onClick={onContinue} width="112px">
                Continue
              </Button>
            )}
          </Box>
        )}
        render={() => (
          <Box>
            {emails.map(({email, confirmed}) => (
              <EmailConfirmation
                key={email}
                email={email}
                confirmed={confirmed}
                onResend={() => onResend(primaryEmail, email)}
                onRemove={() => onRemove(primaryEmail, email)}
              />
            ))}
            {phones.map(({phone, confirmed}) => (
              <PhoneConfirmation
                key={phone}
                phone={phone}
                confirmed={confirmed}
                onConfirm={() => onConfirm(primaryEmail, phone)}
                onRemove={() => onRemove(primaryEmail, phone)}
              />
            ))}
          </Box>
        )}
      />
    </LogoBox>
  );
};

ConfirmIdentity.propTypes = {
  emails: PropTypes.arrayOf(
    PropTypes.shape({
      email: PropTypes.string,
      confirmed: PropTypes.bool,
    }),
  ).isRequired,
  phones: PropTypes.arrayOf(
    PropTypes.shape({
      phone: PropTypes.string,
      confirmed: PropTypes.bool,
    }),
  ).isRequired,
  onContinue: PropTypes.func.isRequired,
  onResend: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default ConfirmIdentity;
