import React from 'react';
import {Box} from 'grommet';
import PropTypes from 'prop-types';
import NotAllowed from './not-allowed';
import FormattedText from '../../../components/formatted-text';

function SubscriptionHistoryScreen({isUserAllowedToView, invoices}) {
  if (!isUserAllowedToView) {
    return <NotAllowed />;
  }

  return (
    <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
      {!invoices ||
        (!invoices.length && (
          <FormattedText
            defaultMessage="No invoices available."
            id="settings.billing.history-empty"
          />
        ))}

      {invoices.map(() => null)}
    </Box>
  );
}

SubscriptionHistoryScreen.propTypes = {
  invoices: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  isUserAllowedToView: PropTypes.bool.isRequired,
};

export default SubscriptionHistoryScreen;
