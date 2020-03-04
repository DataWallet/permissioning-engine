import React from 'react';
import {Box} from 'grommet';
import PropTypes from 'prop-types';
import NotAllowed from './not-allowed';
import FormattedText from '../../../components/formatted-text';
import Spinner from '../../../components/spinner';
import InvoiceRow from '../../../components/dashboard/invoice-row';

function SubscriptionHistoryScreen({isUserAllowedToView, invoices, loading}) {
  if (!isUserAllowedToView) {
    return <NotAllowed />;
  }

  return (
    <Box
      pad={{horizontal: 'large', vertical: 'large'}}
      gap="large"
      overflow="scroll"
    >
      {loading && (
        <Box align="center" pad="xlarge" justify="center">
          <Spinner color="primary" size="48px" />
        </Box>
      )}
      {!loading && (!invoices || !invoices.length) && (
        <FormattedText
          defaultMessage="No invoices available."
          id="settings.billing.history-empty"
        />
      )}
      {invoices &&
        invoices.map(invoice => <InvoiceRow key={invoice.id} {...invoice} />)}
    </Box>
  );
}

SubscriptionHistoryScreen.propTypes = {
  invoices: PropTypes.arrayOf(PropTypes.shape(InvoiceRow.propTypes)).isRequired,
  isUserAllowedToView: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default SubscriptionHistoryScreen;
