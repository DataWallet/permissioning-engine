import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import {Add} from 'grommet-icons';
import {ACTIONS, ACTION_NOUNS} from '@datawallet/constants/cosmos';
import {daysToFullfill} from '@datawallet/common/shared/ccpa-min-requirements';

import {
  CONFIRMED,
  PENDING,
} from '@datawallet/common/shared/request-service-statuses';
import RoundedBox from '../../components/rounded-box';
import AsyncButton from '../../components/async-button';
import FormattedText from '../../components/formatted-text';

import {
  EmailConfirmation,
  PhoneConfirmation,
  AddressConfirmation,
  IdentityConfirmation,
  RectifyConfirmation,
} from '../../components/data-lookup/confirmation';
import {PopoverMenu} from '../../components/popover-menu';
import DefaultModal from '../../modals/default-modal';
import EmailForm from '../../components/data-lookup/email-form';
import PhoneForm from '../../components/data-lookup/phone-form';
import AddressForm from '../../components/data-lookup/address-form';
import usePrevious from '../../hooks/use-previous';
import CheckBox from '../../components/check-box';

const AddMore = ({items}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <PopoverMenu
      closeMenu={() => setMenuOpen(false)}
      items={items}
      menuOpen={menuOpen}
      position="top-right"
    >
      <Box
        background="primary"
        width="48px"
        height="48px"
        round="50%"
        align="center"
        justify="center"
        flex={{grow: 0, shrink: 0}}
        style={{cursor: 'pointer', opacity: menuOpen ? 0.5 : 1}}
        onClick={() => setMenuOpen(true)}
      >
        <Add size="medium" color="white" />
      </Box>
    </PopoverMenu>
  );
};
AddMore.defaultProps = {
  items: [],
};
AddMore.propTypes = {
  items: PopoverMenu.propTypes.items,
};

function isFullyConfirmed(emails, phones) {
  const areEmailsConfirmed =
    emails.length > 0 && emails.every(e => e.status === CONFIRMED);

  const arePhonesConfirmed = phones.every(p => p.status === CONFIRMED);

  return areEmailsConfirmed && arePhonesConfirmed;
}

const ConfirmIdentity = ({
  alreadySubmitted,
  requestType,
  requestFullfilmentStatus,
  modules,
  requiredIdentityPieces,
  id,
  emails,
  phones,
  addresses,
  identity,
  rectify,
  onContinue,
  onConfirmEmail,
  onConfirmPhone,
  onRemoveEmail,
  onRemovePhone,
  onAddNewData,
}) => {
  const confirmed = isFullyConfirmed(emails, phones);

  const identityLength = identity.firstName && identity.lastName ? 1 : 0;
  const rectifyLength = rectify && rectify.length ? 1 : 0;
  const nDataPoints =
    emails.length +
    phones.length +
    addresses.length +
    identityLength +
    rectifyLength;
  const isReady =
    !alreadySubmitted && nDataPoints >= requiredIdentityPieces && confirmed;
  const showWarning = nDataPoints < requiredIdentityPieces;

  const [showModalFor, setShowModalFor] = useState(null);
  const prevShowModalFor = usePrevious(showModalFor);
  const oldEmails = emails.map(x => x.id);
  const oldPhones = phones.map(x => x.id);
  const oldAddresses = addresses;
  const [newEmails, setNewEmails] = useState(oldEmails.concat(['']));
  const [newPhones, setNewPhones] = useState(oldPhones.concat(['']));
  const [newAddresses, setNewAddresses] = useState(oldAddresses.concat([{}]));
  const [signed, setSigned] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (showModalFor && showModalFor !== prevShowModalFor) {
      setSigned(false);
      setNewEmails(oldEmails.concat(['']));
      setNewPhones(oldPhones.concat(['']));
      setNewAddresses(oldAddresses.concat([{}]));
    }
  }, [oldAddresses, oldEmails, oldPhones, prevShowModalFor, showModalFor]);

  async function onConfirmAdd() {
    await onAddNewData({
      emails: newEmails,
      phones: newPhones,
      addresses: newAddresses,
    });
    setShowModalFor(null);
  }

  async function onRequest() {
    if (!signed || !isReady) {
      return;
    }
    setSubmitting(true);
    try {
      await onContinue();
    } finally {
      setSubmitting(false);
    }
  }

  let titleId = 'confirm.title.unconfirmed';

  if (isReady) {
    if (signed) {
      titleId = 'confirm.title.signed';
    } else {
      titleId = 'confirm.title.unsigned';
    }
  } else if (alreadySubmitted) {
    titleId = 'confirm.errors.title';
  }

  return (
    <Box width="606px" alignSelf="center" pad={{horizontal: 'large'}}>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id={titleId}
              values={{days: String(daysToFullfill(requestType))}}
              margin={{bottom: 'medium'}}
              size="2em"
              weight="bold"
            />
            {showWarning && (
              <FormattedText
                id="confirm.warning"
                values={{minDataPoints: requiredIdentityPieces}}
                margin={{bottom: 'medium'}}
                color="primary"
              />
            )}
            {isReady && (
              <Box
                direction="row"
                pad={{vertical: 'medium'}}
                gap="medium"
                align="center"
              >
                <CheckBox
                  color="primary"
                  checked={signed}
                  onChange={() => setSigned(currentValue => !currentValue)}
                />
                <FormattedText id="modal.confirm.double" />
              </Box>
            )}
            {isReady && (
              <Box>
                <AsyncButton
                  primary
                  pending={submitting}
                  color="white"
                  disabled={!isReady || !signed || submitting}
                  onClick={onRequest}
                  width="100%"
                  label={
                    <FormattedText
                      id="confirm.btn.submit"
                      values={{
                        requestTypeNoun:
                          requestType === ACTIONS.LOOKUP
                            ? 'data-categories'
                            : ACTION_NOUNS[requestType],
                      }}
                      color="white"
                    />
                  }
                />
                {requestType !== ACTIONS.DO_NOT_SELL && (
                  <Box pad={{top: 'medium'}}>
                    <FormattedText id="modal.confirm.disclaimer" size="small" />
                  </Box>
                )}
              </Box>
            )}
            {alreadySubmitted && (
              <Box>
                <FormattedText
                  id={
                    requestFullfilmentStatus === PENDING
                      ? 'confirm.errors.already-submitted'
                      : 'confirm.errors.already-processed'
                  }
                  values={{
                    requestTypeNoun:
                      requestType === ACTIONS.LOOKUP
                        ? 'data-categories'
                        : ACTION_NOUNS[requestType],
                  }}
                  color="alert"
                />
              </Box>
            )}
          </Box>
        )}
        render={() => (
          <Box overflow="hidden" round={{bottom: 'large'}}>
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
            {addresses.map((address, i) => (
              // eslint-disable-next-line react/no-array-index-key
              <AddressConfirmation key={i} address={address} />
            ))}
            {identity.firstName && identity.lastName && (
              <IdentityConfirmation identity={identity} />
            )}
            {rectify && <RectifyConfirmation rectify={rectify} />}
          </Box>
        )}
      />
      {!alreadySubmitted && (
        <Box align="end">
          <AddMore
            items={[
              {
                id: 'email',
                label: <FormattedText id="confirm-identity.add-more.email" />,
                onClick: () => setShowModalFor('email'),
              },
              {
                id: 'phone',
                label: <FormattedText id="confirm-identity.add-more.phone" />,
                onClick: () => setShowModalFor('phone'),
              },
              {
                id: 'address',
                label: <FormattedText id="confirm-identity.add-more.address" />,
                onClick: () => setShowModalFor('address'),
              },
            ].filter(x => modules.includes(x.id))}
          />
        </Box>
      )}
      {showModalFor && (
        <DefaultModal
          confirmText="Add"
          cancelText="Cancel"
          onConfirm={() => onConfirmAdd()}
          onDismiss={() => setShowModalFor(null)}
          renderHeader={() => (
            <FormattedText
              id="confirm-identity.add-more.title"
              values={{showModalFor}}
              margin={{bottom: 'medium'}}
              size="2em"
              weight="bold"
            />
          )}
          renderBody={() => {
            if (showModalFor === 'email') {
              return (
                <EmailForm
                  emails={newEmails}
                  errors={[]}
                  readOnly={oldEmails}
                  setEmails={setNewEmails}
                />
              );
            }
            if (showModalFor === 'phone') {
              return (
                <PhoneForm
                  phones={newPhones}
                  errors={[]}
                  readOnly={oldPhones}
                  setPhones={setNewPhones}
                />
              );
            }
            if (showModalFor === 'address') {
              return (
                <AddressForm
                  addresses={newAddresses}
                  errors={[]}
                  readOnly={oldAddresses}
                  setAddresses={setNewAddresses}
                />
              );
            }
            return null;
          }}
        />
      )}
    </Box>
  );
};

ConfirmIdentity.propTypes = {
  alreadySubmitted: PropTypes.bool.isRequired,
  requestFullfilmentStatus: PropTypes.string.isRequired,
  requestType: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  emails: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      status: PropTypes.string,
    }),
  ).isRequired,
  identity: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    middleNames: PropTypes.string,
  }).isRequired,
  phones: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      status: PropTypes.string,
    }),
  ).isRequired,
  addresses: PropTypes.arrayOf(
    PropTypes.shape({
      line1: PropTypes.string,
      line2: PropTypes.string,
      state: PropTypes.string,
      zip: PropTypes.string,
    }),
  ).isRequired,
  rectify: PropTypes.string.isRequired,
  onContinue: PropTypes.func.isRequired,
  onConfirmEmail: PropTypes.func.isRequired,
  onConfirmPhone: PropTypes.func.isRequired,
  onRemoveEmail: PropTypes.func.isRequired,
  onRemovePhone: PropTypes.func.isRequired,
  onAddNewData: PropTypes.func.isRequired,
  modules: PropTypes.arrayOf(
    PropTypes.oneOf(['email', 'phone', 'address', 'identity']),
  ).isRequired,
  requiredIdentityPieces: PropTypes.number.isRequired,
};

export default ConfirmIdentity;
