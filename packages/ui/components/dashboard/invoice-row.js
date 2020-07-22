import React from 'react';
import PropTypes from 'prop-types';
import {Box, Grid, Text} from 'grommet';
import {StatusGood, CircleInformation} from 'grommet-icons';
import format from 'date-fns/format';
import DefaultPopoverMenu from '../popover-menu';
import FormattedText from '../formatted-text';

const Formatter = Intl.NumberFormat('en-US');

export default function InvoiceRow({
  hosted_invoice_url: hostedInvoiceUrl,
  invoice_pdf: invoicePdf,
  id,
  status,
  total,
  created,
}) {
  return (
    <Box border={{color: 'light-3', side: 'bottom'}} pad={{bottom: 'small'}}>
      <Grid rows={['24px']} columns={['auto auto 15% 15% 52px']} gap="medium">
        <Box justify="center">
          {status === 'paid' ? (
            <StatusGood size="medium" color="primary" />
          ) : (
            <CircleInformation size="medium" color="alert" />
          )}
        </Box>
        <Box justify="center">
          <Text size="large" weight={500} truncate>
            {id}
          </Text>
        </Box>
        <Box justify="center">
          <Text size="large" truncate>
            {format(new Date(created * 1000), 'LLL do')}
          </Text>
        </Box>
        <Box justify="center">
          <Text size="large" truncate>
            ${Formatter.format(total / 100)}
            {total === 0 ? ' (Trial)' : ''}
          </Text>
        </Box>
        <Box justify="end" direction="row" align="center" gap="medium">
          <Box flex={{shrink: 0}}>
            <DefaultPopoverMenu
              items={
                status !== 'paid'
                  ? [
                      {
                        id: 'retry',
                        disabled: true,
                        label: (
                          <FormattedText
                            id="billing.history.try-btn"
                            defaultMessage="Retry"
                          />
                        ),
                        onClick: () => {
                          // TODO
                        },
                      },
                    ]
                  : [
                      {
                        id: 'details',
                        label: (
                          <FormattedText
                            id="billing.history.details-btn"
                            defaultMessage="Details"
                          />
                        ),
                        onClick: () => {
                          window.open(
                            hostedInvoiceUrl,
                            '_blank',
                            'noopener noreferrer',
                          );
                        },
                      },
                      {
                        id: 'download',
                        label: (
                          <FormattedText
                            id="billing.history.download-btn"
                            defaultMessage="Download"
                          />
                        ),
                        onClick: () => {
                          window.open(
                            invoicePdf,
                            '_blank',
                            'noopener noreferrer',
                          );
                        },
                      },
                    ]
              }
            />
          </Box>
        </Box>
      </Grid>
    </Box>
  );
}

InvoiceRow.propTypes = {
  hosted_invoice_url: PropTypes.string.isRequired,
  invoice_pdf: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  total: PropTypes.number.isRequired,
  created: PropTypes.number.isRequired,
};
