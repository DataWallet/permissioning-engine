import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Markdown} from 'grommet';
import ConfirmModal from '../../../modals/confirm';
import FormattedText from '../../../components/formatted-text';

const formatter = Intl.NumberFormat('en-US');
export default function ResumeSubscriptionRenewalModal({
  onDismiss,
  onConfirm,
  endDate,
  price,
  planName,
  planPeriod,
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
            id="resume-subscription-renewal-modal-header"
            defaultMessage="Resume renewal"
            size="xlarge"
          />
        </Box>
      )}
      renderBody={() => (
        <FormattedText
          id="resume-subscription-renewal-modal-body"
          // eslint-disable-next-line no-template-curly-in-string
          defaultMessage="By resuming your subscription renewal, you will be billed for **Datawallet Compliance {planName} {planPeriod}** on {endDate} for ${price}."
          values={{
            endDate,
            price: formatter.format(price),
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

ResumeSubscriptionRenewalModal.propTypes = {
  onDismiss: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  endDate: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  planName: PropTypes.string.isRequired,
  planPeriod: PropTypes.string.isRequired,
};
