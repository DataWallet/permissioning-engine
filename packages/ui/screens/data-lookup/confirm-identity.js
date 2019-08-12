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

export const CONFIRMED = 'confirmed';

function isFullyConfirmed(emails, phones) {
  const areEmailsConfirmed =
    emails.length > 0 && emails.every(e => e.status === CONFIRMED);

  const arePhonesConfirmed = phones.every(p => p.status === CONFIRMED);

  return areEmailsConfirmed && arePhonesConfirmed;
}

const ConfirmIdentity = ({
  emails,
  phones,
  onContinue,
  onConfirmEmail,
  onConfirmPhone,
  onRemoveEmail,
  onRemovePhone,
}) => {
  const primaryEmail = emails.length > 0 ? emails[0].id : null;
  const isReady = isFullyConfirmed(emails, phones);

  return (
    <LogoBox>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="confirm.title"
              defaultMessage={
                isReady
                  ? 'Looks good! Next we’ll start the lookup process. It can take up to 30 days.'
                  : 'To continue your data lookup please confirm all contact details below'
              }
              margin={{bottom: 'medium'}}
              size="2em"
              weight="bold"
            />
            {isReady && (
              <Button primary onClick={onContinue} width="112px">
                Continue
              </Button>
            )}
          </Box>
        )}
        render={() => (
          <Box>
            {emails.map(({id, status}) => (
              <EmailConfirmation
                key={id}
                email={id}
                confirmed={status === CONFIRMED}
                onConfirm={() => onConfirmEmail(primaryEmail, id)}
                onRemove={() => onRemoveEmail(primaryEmail, id)}
              />
            ))}
            {phones.map(({id, status}) => (
              <PhoneConfirmation
                key={id}
                phone={id}
                confirmed={status === CONFIRMED}
                onConfirm={() => onConfirmPhone(primaryEmail, id)}
                onRemove={() => onRemovePhone(primaryEmail, id)}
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
      id: PropTypes.string,
      status: PropTypes.string,
    }),
  ).isRequired,
  phones: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      status: PropTypes.string,
    }),
  ).isRequired,
  onContinue: PropTypes.func.isRequired,
  onConfirmEmail: PropTypes.func.isRequired,
  onConfirmPhone: PropTypes.func.isRequired,
  onRemoveEmail: PropTypes.func.isRequired,
  onRemovePhone: PropTypes.func.isRequired,
};

export default ConfirmIdentity;
