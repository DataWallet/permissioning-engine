import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import {Box, RadioButtonGroup} from 'grommet';
import {ACTIONS} from '@datawallet/constants/cosmos';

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
import RadioButton from '../../components/radio-button';

export const CONFIRMED = 'confirmed';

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
  const [requestType, setRequestType] = useState(null);

  useEffect(() => {
    if (showModalFor && showModalFor !== prevShowModalFor) {
      setSigned(false);
      setNewEmails(oldEmails.concat(['']));
      setNewPhones(oldPhones.concat(['']));
      setNewAddresses(oldAddresses.concat([{}]));
    }
  }, [oldAddresses, oldEmails, oldPhones, prevShowModalFor, showModalFor]);

  useEffect(() => {
    if (!signed) {
      setRequestType(null);
    }
  }, [signed]);

  async function onConfirmAdd() {
    await onAddNewData({
      emails: newEmails,
      phones: newPhones,
      addresses: newAddresses,
    });
    setShowModalFor(null);
  }

  function onRequest() {
    if (!requestType || !signed || !isReady) {
      return;
    }
    switch (requestType) {
      case ACTIONS.DELETE:
        onRequestDeletion();
        break;
      case ACTIONS.LOOKUP:
        onCategoriesDownload();
        break;
      case ACTIONS.DOWNLOAD:
        onRequestDownload();
        break;
      default:
        break;
    }
  }

  let titleId = 'confirm.title.unconfirmed';

  if (isReady) {
    if (signed) {
      titleId = 'confirm.title.signed';
    } else {
      titleId = 'confirm.title.unsigned';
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
              margin={{bottom: 'medium'}}
              size="2em"
              weight="bold"
            />
            {showWarning && (
              <FormattedText
                id="confirm.warning"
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
                <FormattedText id="modal.confirm.double" />
              </Box>
            )}
            {isReady && (
              <Box direction="column" gap="medium" wrap>
                <Box pad={{left: 'medium'}}>
                  <RadioButtonGroup
                    name="requestType"
                    options={[
                      {
                        id: 'confirm.radio.delete',
                        value: 'delete',
                        disabled: !signed,
                      },
                      {
                        id: 'confirm.radio.download',
                        value: 'download',
                        disabled: !signed,
                      },
                      {
                        id: 'confirm.radio.lookup',
                        value: 'lookup',
                        disabled: !signed,
                      },
                    ]}
                    value={requestType}
                    onChange={event => {
                      if (signed) {
                        setRequestType(event.target.value);
                      }
                    }}
                  >
                    {(option, {checked}) => (
                      <Box
                        direction="row"
                        pad={{vertical: 'medium'}}
                        gap="medium"
                        align="center"
                      >
                        <RadioButton
                          color="primary"
                          checked={checked}
                          disabled={option.disabled}
                          onSelect={() => setRequestType(option.value)}
                          size="21px"
                        />
                        <FormattedText id={option.id} />
                      </Box>
                    )}
                  </RadioButtonGroup>
                </Box>
                <Button
                  primary
                  disabled={!isReady || !signed || !requestType}
                  onClick={onRequest}
                  width="100%"
                  label={
                    <FormattedText id="confirm.btn.submit" color="light-1" />
                  }
                />
              </Box>
            )}
            {isReady && (
              <Box pad={{top: 'medium'}}>
                <FormattedText id="modal.confirm.disclaimer" size="small" />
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
              label: <FormattedText id="confirm-identity.add-more.email" />,
              onClick: () => setShowModalFor('email'),
            },
            {
              id: 'add-phone',
              label: <FormattedText id="confirm-identity.add-more.phone" />,
              onClick: () => setShowModalFor('phone'),
            },
            // {
            //   id: 'add-address',
            //   label: (
            //     <FormattedText
            //       id="confirm-identity.add-more.address"
            //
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
