import React from 'react';
import PropTypes from 'prop-types';
import {DOMAIN} from '@datawallet/constants/urls';
import FormattedText from '../../components/formatted-text';
import ConfirmModal from '../confirm';

const UpgradeModal = ({onDismiss, redirect}) => {
  return (
    <ConfirmModal
      onDismiss={() => {
        window.open(
          `https://${DOMAIN}.com/pricing`,
          '_blank',
          'noopener noreferrer',
        );
        return null;
      }}
      onConfirm={() => {
        redirect('/settings/billing/subscription');
        onDismiss();
      }}
      onClose={onDismiss}
      confirmText="Upgrade"
      cancelText="Learn more"
      renderHeader={() => (
        <FormattedText
          size="xxlarge"
          margin={{bottom: 'xsmall'}}
          id="member-upgrade-modal-header"
          defaultMessage="Please upgrade your account"
        />
      )}
      renderBody={() => (
        <FormattedText
          id="member-upgrade-modal-body"
          defaultMessage="To access these features you'll need to upgrade your account. A list of all the features offered at each pricing level can be found on our pricing page."
        />
      )}
    />
  );
};

UpgradeModal.propTypes = {
  onDismiss: PropTypes.func.isRequired,
  redirect: PropTypes.func.isRequired,
};

export default UpgradeModal;
