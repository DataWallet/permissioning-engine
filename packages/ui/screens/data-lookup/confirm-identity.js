import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import RoundedBox from '../../components/rounded-box';
import Button from '../../components/button';
import FormattedText from '../../components/formatted-text';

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
  id,
  emails,
  phones,
  onContinue,
  onConfirmEmail,
  onConfirmPhone,
  onRemoveEmail,
  onRemovePhone,
}) => {
  const isReady = isFullyConfirmed(emails, phones);

  return (
    <Box width="606px" alignSelf="center" pad={{horizontal: 'large'}}>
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
              <Button
                primary
                onClick={onContinue}
                width="112px"
                label={
                  <FormattedText
                    id="confirm.btn.continue"
                    defaultMessage="Continue"
                    color="light-1"
                  />
                }
              />
            )}
          </Box>
        )}
        render={() => (
          <Box>
            {emails.map(({id: email, status}) => (
              <EmailConfirmation
                key={email}
                email={email}
                confirmed={status === CONFIRMED}
                onConfirm={() => onConfirmEmail(id, email)}
                onRemove={() => onRemoveEmail(id, email)}
              />
            ))}
            {phones.map(({id: phone, status}) => (
              <PhoneConfirmation
                key={phone}
                phone={phone}
                confirmed={status === CONFIRMED}
                onConfirm={() => onConfirmPhone(id, phone)}
                onRemove={() => onRemovePhone(id, phone)}
              />
            ))}
          </Box>
        )}
      />
    </Box>
  );
};

ConfirmIdentity.propTypes = {
  id: PropTypes.string.isRequired,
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
