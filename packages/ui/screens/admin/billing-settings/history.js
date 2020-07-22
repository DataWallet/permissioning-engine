import React from 'react';
import {Box, Grid} from 'grommet';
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
      {!loading && !invoices.length && (
        <FormattedText
          defaultMessage="No invoices available."
          id="settings.billing.history-empty"
        />
      )}
      {!loading && !!invoices.length && (
        <Grid rows={['24px']} columns={['auto auto 15% 15% 52px']} gap="medium">
          <Box>
            <FormattedText
              id="invoices.column.status"
              defaultMessage="Status"
            />
          </Box>
          <Box>
            <FormattedText
              id="invoices.column.id"
              defaultMessage="Stripe's Invoice ID"
            />
          </Box>
          <Box>
            <FormattedText
              id="invoices.column.created"
              defaultMessage="Created At"
            />
          </Box>
          <Box>
            <FormattedText id="invoices.column.total" defaultMessage="Amount" />
          </Box>
          <Box />
        </Grid>
      )}
      {!loading &&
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
