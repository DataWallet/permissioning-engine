import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Markdown} from 'grommet';
import ConfirmModal from '../../../modals/confirm';
import FormattedText from '../../../components/formatted-text';

const formatter = Intl.NumberFormat('en-US');
export default function DiscardSubscriptionChangesModal({
  onDismiss,
  onConfirm,
  switchDate,
  price,
  planName,
  planPeriod,
  scheduledPlanPrice,
  scheduledPlanName,
  scheduledPlanPeriod,
}) {
  const [resuming, setResuming] = useState(false);
  return (
    <ConfirmModal
      disabled={resuming}
      onDismiss={onDismiss}
      onConfirm={async () => {
        setResuming(true);
        await onConfirm();
        setResuming(false);
      }}
      renderHeader={() => (
        <Box pad={{bottom: 'medium'}}>
          <FormattedText
            id="discard-subscription-changes-modal-header"
            defaultMessage="Cancel scheduled changes"
            size="xlarge"
          />
        </Box>
      )}
      renderBody={() => (
        <Box gap="medium">
          <FormattedText
            id="discard-subscription-changes-modal-body"
            defaultMessage="Cancel your plan update to **Datawallet Compliance {planName} {planPeriod}**, scheduled for {switchDate}."
            values={{
              switchDate,
              price: formatter.format(scheduledPlanPrice),
              planName: scheduledPlanName,
              planPeriod: scheduledPlanPeriod,
            }}
            as={Markdown}
          />
          <FormattedText
            id="discard-subscription-changes-modal-body"
            // eslint-disable-next-line no-template-curly-in-string
            defaultMessage="Note: Unless you cancel your current plan's renewal, you will be billed for **Datawallet Compliance {planName} {planPeriod}** on {switchDate} for ${price}"
            values={{
              switchDate,
              price: formatter.format(price),
              planName,
              planPeriod,
            }}
            as={Markdown}
          />
        </Box>
      )}
      confirmText="Confirm"
      cancelText="Keep"
    />
  );
}

DiscardSubscriptionChangesModal.propTypes = {
  onDismiss: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  switchDate: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  planName: PropTypes.string.isRequired,
  planPeriod: PropTypes.string.isRequired,
  scheduledPlanPrice: PropTypes.number.isRequired,
  scheduledPlanName: PropTypes.string.isRequired,
  scheduledPlanPeriod: PropTypes.string.isRequired,
};
