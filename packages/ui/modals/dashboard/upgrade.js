import React from 'react';
import {Link} from 'react-router-dom';
import PropTypes from 'prop-types';
import {Text} from 'grommet';
import {DOMAIN} from '@datawallet/constants/urls';
import FormattedText from '../../components/formatted-text';
import ConfirmModal from '../confirm';

const UpgradeModal = ({onDismiss}) => {
  const PrimaryLink = ({to, message}) => {
    return (
      <Link to={to} onClick={onDismiss}>
        <Text color="primary" size="large">
          {message}
        </Text>
      </Link>
    );
  };
  PrimaryLink.propTypes = {
    to: PropTypes.string.isRequired,
    message: PropTypes.string.isRequired,
  };

  return (
    <ConfirmModal
      onConfirm={() => {
        window.location.replace(`https://${DOMAIN}.com/pricing`);
        return null;
      }}
      onDismiss={onDismiss}
      confirmText="Upgrade"
      cancelText="Not now"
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
};

export default UpgradeModal;
