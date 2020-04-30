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
}) {
  const [resuming, setResuming] = useState(false);
  return (
    <ConfirmModal
      pending={resuming}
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
          defaultMessage="By resuming your subscription renewal, you will be billed for **Datawallet Compliance {planName}** on {endDate} for ${price}."
          values={{
            endDate,
            price: formatter.format(price),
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

ResumeSubscriptionRenewalModal.propTypes = {
  onDismiss: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  endDate: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  planName: PropTypes.string.isRequired,
};
