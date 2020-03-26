import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Markdown} from 'grommet';
import ConfirmModal from '../../../modals/confirm';
import FormattedText from '../../../components/formatted-text';

export default function CancelSubscriptionModal({
  onDismiss,
  onConfirm,
  endDate,
  planName,
  planPeriod,
}) {
  const [removing, setRemoving] = useState(false);
  return (
    <ConfirmModal
      alert
      disabled={removing}
      onDismiss={onDismiss}
      onConfirm={async () => {
        setRemoving(true);
        await onConfirm();
        setRemoving(false);
      }}
      renderHeader={() => (
        <Box pad={{bottom: 'medium'}}>
          <FormattedText
            id="cancel-subscription-modal-header"
            defaultMessage="Cancel renewal"
            size="xlarge"
          />
        </Box>
      )}
      renderBody={() => (
        <FormattedText
          id="cancel-subscription-modal-body"
          defaultMessage="By canceling your renewal, you will lose access to **Datawallet Compliance {planName} {planPeriod}** starting {endDate}."
          values={{
            endDate,
            planName,
            planPeriod,
          }}
          as={Markdown}
        />
      )}
      confirmText="Confirm"
      cancelText="Keep"
    />
  );
}

CancelSubscriptionModal.propTypes = {
  onDismiss: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  endDate: PropTypes.string.isRequired,
  planName: PropTypes.string.isRequired,
  planPeriod: PropTypes.string.isRequired,
};
