import React, {useState, useEffect, useCallback} from 'react';
import {useIntl} from 'react-intl';
import {Box} from 'grommet';

import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {
  CONFIRMED,
  PENDING,
} from '@datawallet/common/shared/request-service-statuses';
import {
  UNCONFIRMED_REQUEST,
  CONFIRMED_REQUEST,
} from '@datawallet/constants/onboarding-data';
import ConfirmModal from '@datawallet/ui/modals/confirm';
import FormattedText from '@datawallet/ui/components/formatted-text';
import {
  getAvailableModules,
  minRequirements,
} from '@datawallet/common/shared/ccpa-min-requirements';
import {
  retrieveUserData,
  askEmailVerification,
  removeUserIdentity,
  updateUserIdentity,
  startLookupProcess,
} from '../services/data-lookup';
import OnboardingState from '../state/onboarding';

const ConfirmIdentityContainer = ({history, match}) => {
  const {id} = match.params;

  const intl = useIntl();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [request, setRequest] = useState({
    status: PENDING,
    requestType: undefined,
    requestStatus: undefined,
    emails: [],
    phones: [],
    addresses: [],
    identity: {
      firstName: '',
      lastName: '',
      middleNames: '',
    },
  });
  const {
    requestType,
    emails,
    phones,
    addresses,
    identity,
    status,
    requestStatus,
  } = request;
  const {dummyUser} = OnboardingState.useContainer();

  const fetchUser = useCallback(async () => {
    if (dummyUser && id === 'unconfirmed') {
      setRequest(UNCONFIRMED_REQUEST);
      return;
    }
    if (dummyUser && (id === 'confirmed' || id === 'confirmed-accepted')) {
      setRequest(CONFIRMED_REQUEST);
      return;
    }
    const user = await retrieveUserData(id);
    setRequest(user);
  }, [id, dummyUser]);

  useEffect(() => {
    if (id) {
      fetchUser();
    }
  }, [fetchUser, id]);

  // go to phone code confirmation
  function onConfirmPhone(uid, phone) {
    history.push(`/confirm-identity/${uid}/phone`, {id: uid, phone});
  }

  // remove a specific email address
  function onRemoveEmail(uid, email) {
    removeUserIdentity(uid, {email});
    setRequest(user => ({
      ...user,
      emails: user.emails.filter(e => e.id !== email),
    }));
  }

  // remove a specific phone number
  function onRemovePhone(uid, phone) {
    removeUserIdentity(uid, {phone});
    setRequest(user => ({
      ...user,
      phones: phones.filter(p => p.id !== phone),
    }));
  }

  async function onAddNewData(newData) {
    await updateUserIdentity(id, newData);
    await fetchUser();
  }

  async function onContinue(bypass = false) {
    if (requestType === ACTIONS.DELETE && !bypass) {
      setShowConfirmModal(true);
    } else {
      setSubmittingRequest(true);
      try {
        await startLookupProcess({userId: id, requestType});
        history.push(`/wait/${requestType}`);
      } finally {
        setSubmittingRequest(false);
      }
    }
  }

  return (
    <>
      {showConfirmModal && (
        <ConfirmModal
          alert
          disabled={submittingRequest}
          cancelText={intl.formatMessage({
            id: 'confirm.delete-modal.cancel-btn',
          })}
          confirmText={intl.formatMessage({
            id: 'confirm.delete-modal.continue-btn',
          })}
          onConfirm={async () => {
            await onContinue(true);
            setShowConfirmModal(false);
          }}
          onDismiss={() => {
            setShowConfirmModal(false);
          }}
          onCancel={() => {
            setShowConfirmModal(false);
          }}
          renderHeader={() => (
            <FormattedText
              size="xxlarge"
              weight="500"
              margin={{bottom: 'xsmall'}}
              id="confirm.delete-modal.title"
            />
          )}
          renderBody={() => (
            <Box>
              <FormattedText
                id="confirm.delete-modal.body"
                values={{
                  strong: (...chunks) => <strong>{chunks}</strong>,
                }}
              />
            </Box>
          )}
        />
      )}
      <ConfirmIdentity
        alreadySubmitted={status === CONFIRMED}
        requestFullfilmentStatus={requestStatus}
        modules={getAvailableModules(requestType)}
        requiredIdentityPieces={minRequirements(requestType)}
        id={id}
        requestType={requestType}
        emails={emails}
        phones={phones}
        identity={identity}
        addresses={addresses}
        onContinue={onContinue}
        onConfirmEmail={askEmailVerification}
        onConfirmPhone={onConfirmPhone}
        onRemoveEmail={onRemoveEmail}
        onRemovePhone={onRemovePhone}
        onAddNewData={onAddNewData}
      />
    </>
  );
};

export default ConfirmIdentityContainer;
