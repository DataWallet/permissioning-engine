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
}) {
  const [removing, setRemoving] = useState(false);
  return (
    <ConfirmModal
      alert
      pending={removing}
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
          defaultMessage="By canceling your renewal, you will lose access to **Datawallet Compliance {planName}** starting {endDate}."
          values={{
            endDate,
            planName,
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
};
