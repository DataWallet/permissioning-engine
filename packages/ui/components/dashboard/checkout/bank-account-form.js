import React, {useEffect} from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {isDev} from '@datawallet/constants/environment';
import FormattedText from '../../formatted-text';
import Button from '../../button';
import Plaid from '../../../providers/plaid';
import Spinner from '../../spinner';
import ReviewAccountData from './review-bank-account-data';

export default function BankAccountForm({bankState, onBankStateChange}) {
  const {
    plaidHandler,
    plaid,
    setPlaidCallbacks,
    loadPlaid,
    plaidLoading,
  } = Plaid.useContainer();
  const {source, pending} = bankState;

  useEffect(() => {
    if (!plaid && !plaidLoading) {
      loadPlaid();
    }
    if (plaid && !plaidHandler) {
      setPlaidCallbacks({
        onSuccess: (publicToken, metadata) => {
          const {account_id: accountId} = metadata;
          onBankStateChange({
            complete: true,
            errored: false,
            pending: false,
            publicToken,
            accountId,
            source: {
              bankName: metadata.institution.name,
              last4: metadata.account.mask,
            },
          });
        },
        onExit: () => {
          onBankStateChange({
            complete: false,
            errored: false,
            pending: false,
            source: null,
          });
        },
      });
    }
  }, [
    plaidHandler,
    loadPlaid,
    plaidLoading,
    plaid,
    setPlaidCallbacks,
    onBankStateChange,
  ]);

  function onButtonClick() {
    onBankStateChange({
      complete: false,
      errored: false,
      pending: true,
      source: null,
    });
    plaidHandler.open();
  }

  return (
    <div style={{position: 'relative'}}>
      {plaidLoading ||
        (pending && (
          <Box
            background="light-1"
            align="center"
            justify="center"
            style={{position: 'absolute', top: 0, left: 0, zIndex: 10}}
            fill
          >
            <Spinner color="primary" size="48px" />
          </Box>
        ))}
      <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
        <Box gap="medium">
          {source ? (
            <Box>
              <ReviewAccountData
                last4={source.last4}
                bankName={source.bankName}
              />
            </Box>
          ) : (
            <Box>
              <Text>
                Use the button below to connect your bank account to Datawallet.
              </Text>
            </Box>
          )}
          <Box align="center">
            <Button
              disabled={!plaidHandler}
              onClick={onButtonClick}
              primary={!source}
              label={
                <FormattedText
                  id={`dashboard.payment.${
                    source ? 'update' : 'new'
                  }-direct-debit`}
                  defaultMessage={
                    source
                      ? `Select another bank account`
                      : `Connect your bank account`
                  }
                  color={source ? 'dark-1' : 'light-1'}
                />
              }
            />
          </Box>
          {isDev && (
            <>
              <Button
                outline
                label={
                  <FormattedText
                    id="dashboard.payment.direct-debit"
                    defaultMessage="(dev) Add a SUCCESSFUL card"
                  />
                }
                onClick={async () => {
                  // TODO
                  // await fetch('/sources?test_account=success', {
                  //   method: 'POST',
                  // });
                }}
              />
              <Button
                outline
                label={
                  <FormattedText
                    id="dashboard.payment.direct-debit"
                    defaultMessage="(dev) Add an INSUFFICIENT_FUNDS card"
                  />
                }
                onClick={async () => {
                  // TODO
                  // await fetch('/sources?test_account=failure', {
                  //   method: 'POST',
                  // });
                }}
              />
            </>
          )}
        </Box>
      </Box>
    </div>
  );
}

BankAccountForm.propTypes = {
  onBankStateChange: PropTypes.func.isRequired,
  bankState: PropTypes.shape({
    pending: PropTypes.bool,
    source: PropTypes.shape({
      last4: PropTypes.string,
      bankName: PropTypes.string,
    }),
  }).isRequired,
};
