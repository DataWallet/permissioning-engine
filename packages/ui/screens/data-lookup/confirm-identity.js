import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import {Add} from 'grommet-icons';
import RoundedBox from '../../components/rounded-box';
import Button from '../../components/button';
import FormattedText from '../../components/formatted-text';

import {
  EmailConfirmation,
  PhoneConfirmation,
  AddressConfirmation,
  IdentityConfirmation,
} from '../../components/data-lookup/confirmation';
import {PopoverMenu} from '../../components/popover-menu';
import DefaultModal from '../../modals/default-modal';
import EmailForm from '../../components/data-lookup/email-form';
import PhoneForm from '../../components/data-lookup/phone-form';
import AddressForm from '../../components/data-lookup/address-form';
import usePrevious from '../../hooks/use-previous';
import CheckBox from '../../components/check-box';

export const CONFIRMED = 'confirmed';

const AddMore = ({items}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <PopoverMenu
      closeMenu={() => setMenuOpen(false)}
      items={items}
      menuOpen={menuOpen}
      position="top-left"
      height="30px"
      width="51px"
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
  id,
  emails,
  phones,
  addresses,
  identity,
  onRequestDeletion,
  onRequestDownload,
  onCategoriesDownload,
  onConfirmEmail,
  onConfirmPhone,
  onRemoveEmail,
  onRemovePhone,
  onAddNewData,
}) => {
  const confirmed = isFullyConfirmed(emails, phones);

  const nDataPoints = emails.length + phones.length;
  const MIN_DATA_POINTS = 2;
  const isReady = nDataPoints >= MIN_DATA_POINTS && confirmed;
  const showWarning = nDataPoints < MIN_DATA_POINTS;

  const [showModalFor, setShowModalFor] = useState(null);
  const prevShowModalFor = usePrevious(showModalFor);
  const oldEmails = emails.map(x => x.id);
  const oldPhones = phones.map(x => x.id);
  const oldAddresses = addresses;
  const [newEmails, setNewEmails] = useState(oldEmails.concat(['']));
  const [newPhones, setNewPhones] = useState(oldPhones.concat(['']));
  const [newAddresses, setNewAddresses] = useState(oldAddresses.concat([{}]));
  const [signed, setSigned] = useState(false);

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

  let titleId = 'confirm.title.unconfirmed';
  let message =
    'To continue your data request please confirm all contact details below';
  if (isReady) {
    if (signed) {
      titleId = 'confirm.title.signed';
      message =
        'Looks good! Press either button to start the process. It can take up to 45 days.';
    } else {
      titleId = 'confirm.title.unsigned';
      message =
        'Read the declaration below and indicate your agreement to continue.';
    }
  }

  return (
    <Box width="606px" alignSelf="center" pad={{horizontal: 'large'}}>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id={titleId}
              defaultMessage={message}
              margin={{bottom: 'medium'}}
              size="2em"
              weight="bold"
            />
            {showWarning && (
              <FormattedText
                id="confirm.warning"
                defaultMessage="In order to start a request, please provide at least {MIN_DATA_POINTS} identifiable pieces of information by clicking the + button below. (Two of the same type, like email, counts as 2 pieces.)"
                values={{MIN_DATA_POINTS}}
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
                <FormattedText
                  id="modal.confirm.double"
                  defaultMessage="I hereby declare under penalty of perjury that I am the consumer whose personal information is the subject of the request."
                />
              </Box>
            )}
            <Box direction="row" gap="medium">
              <Button
                primary
                disabled={!isReady || !signed}
                onClick={isReady && signed ? onRequestDeletion : null}
                width="50%"
                label={
                  <FormattedText
                    id="confirm.btn.delete"
                    defaultMessage="Start a delete request"
                    color="light-1"
                  />
                }
              />
              <Button
                primary
                disabled={!isReady || !signed}
                onClick={isReady && signed ? onRequestDownload : null}
                width="50%"
                label={
                  <FormattedText
                    id="confirm.btn.download"
                    defaultMessage="Start a download request"
                    color="light-1"
                  />
                }
              />
            </Box>
            <Box direction="row" gap="medium" pad={{top: 'small'}}>
              <Button
                primary
                disabled={!isReady || !signed}
                onClick={isReady && signed ? onCategoriesDownload : null}
                width="100%"
                label={
                  <FormattedText
                    id="confirm.btn.lookup"
                    defaultMessage="Start a categories of information request"
                    color="light-1"
                  />
                }
              />
            </Box>
            {isReady && (
              <Box pad={{top: 'medium'}}>
                <FormattedText
                  id="modal.confirm.disclaimer"
                  size="small"
                  defaultMessage="Disclaimer: you might not be able to download all of your data successfully if you request a data deletion first."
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
            <IdentityConfirmation identity={identity} />
          </Box>
        )}
      />
      <Box align="end">
        <AddMore
          items={[
            {
              id: 'add-email',
              label: (
                <FormattedText
                  id="confirm-identity.add-more.email"
                  defaultMessage="Add email"
                />
              ),
              onClick: () => setShowModalFor('email'),
            },
            {
              id: 'add-phone',
              label: (
                <FormattedText
                  id="confirm-identity.add-more.phone"
                  defaultMessage="Add phone number"
                />
              ),
              onClick: () => setShowModalFor('phone'),
            },
            // {
            //   id: 'add-address',
            //   label: (
            //     <FormattedText
            //       id="confirm-identity.add-more.address"
            //       defaultMessage="Add address"
            //     />
            //   ),
            //   onClick: () => setShowModalFor('address'),
            // },
          ]}
        />
      </Box>
      {showModalFor && (
        <DefaultModal
          confirmText="Add"
          cancelText="Cancel"
          onConfirm={() => onConfirmAdd()}
          onDismiss={() => setShowModalFor(null)}
          renderHeader={() => (
            <FormattedText
              id="confirm-identity.add-more.title"
              defaultMessage="Add a new {showModalFor} entry to your data lookup"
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
  onRequestDeletion: PropTypes.func.isRequired,
  onRequestDownload: PropTypes.func.isRequired,
  onCategoriesDownload: PropTypes.func.isRequired,
  onConfirmEmail: PropTypes.func.isRequired,
  onConfirmPhone: PropTypes.func.isRequired,
  onRemoveEmail: PropTypes.func.isRequired,
  onRemovePhone: PropTypes.func.isRequired,
  onAddNewData: PropTypes.func.isRequired,
};

export default ConfirmIdentity;
