import {Box} from 'grommet';
import Checkout, {
  CHOOSE_PAYMENT_AND_FILL,
  REVIEW_PLAN_AND_PAYMENT,
  PAYMENT_SCREEN,
} from '@datawallet/ui/components/dashboard/checkout';
import React, {useEffect} from 'react';

import Authentication from '../state/authentication';
import Company from '../state/company';
import PaymentMethods from '../state/payment-methods';
import Subscription from '../state/subscription';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function PaymentForm({onClose}) {
  const {fetch} = Authentication.useContainer();
  const {company, fetchCompany} = Company.useContainer();
  const {fetchSubscription} = Subscription.useContainer();
  const {
    fetchPaymentMethods,
    // fetchSources,
    // sources,
    // deleteSource,
  } = PaymentMethods.useContainer();

  useEffect(() => {
    if (!company) {
      fetchCompany();
    }
  }, [fetchCompany, company]);

  const handleCardCheckout = async ({data: {paymentMethod}}) => {
    // TODO extract to service
    await fetch('/payment_methods', {
      method: 'POST',
      body: JSON.stringify({
        id: paymentMethod.id,
      }),
    });

    await sleep(6000);

    fetchSubscription();
    fetchPaymentMethods();
  };

  const handleCheckout = ({paymentType, ...opts}) => {
    if (paymentType === 'card') {
      return handleCardCheckout(opts);
    }
    throw new Error(`Unkown paymentType "${paymentType}"`, opts);
  };

  // const plaidHandler = window.Plaid.create({
  //   clientName: 'Datawallet',
  //   env: 'sandbox',
  //   apiVersion: 'v2',
  //   key: 'cf8130cd8cbe4f97c302157f841901',
  //   product: ['auth', 'transactions'],
  //   onSuccess: async (publicToken, metadata) => {
  //     const {account_id: accountId} = metadata;
  //     await fetch('/sources', {
  //       method: 'POST',
  //       body: JSON.stringify({
  //         publicToken,
  //         accountId,
  //       }),
  //     });
  //     await sleep(2000);
  //     fetchSources();
  //   },
  //   onExit: () => {},
  // });

  // const onPaymentMethod = useCallback(
  //   ({paymentMethod}) => setPaymentMethodId(paymentMethod.id),
  //   [],
  // );

  return (
    <Box>
      <Checkout
        activePlanId="essentials_monthly"
        onCheckout={handleCheckout}
        onClose={onClose}
        plans={{
          essentials_monthly: {
            id: 'essentials_monthly',
            monthlyCost: 650,
          },
        }}
        allSteps={[
          CHOOSE_PAYMENT_AND_FILL,
          REVIEW_PLAN_AND_PAYMENT,
          PAYMENT_SCREEN,
        ]}
      />
      {/* <Tabs> */}
      {/*   <Tab title="Credit card"> */}
      {/*     <Box pad="medium"> */}
      {/*       <CardForm onChange={onPaymentMethod} /> */}
      {/*     </Box> */}
      {/*     <Box pad="medium"> */}
      {/*       {/\* <form> *\/} */}
      {/*       {/\*   <CardElement /> *\/} */}
      {/*       {/\* </form> *\/} */}
      {/*       <Button */}
      {/*         disabled={!paymentMethodId} */}
      {/*         label={ */}
      {/*           <FormattedText */}
      {/*             id="dismiss-modal-button" */}
      {/*             defaultMessage="Save & Pay" */}
      {/*             color="light-1" */}
      {/*           /> */}
      {/*         } */}
      {/*         icon={<Checkmark color="light-1" size="small" />} */}
      {/*         reverseIcon */}
      {/*         onClick={handleSubmit} */}
      {/*         pad="small" */}
      {/*         primary */}
      {/*       /> */}
      {/*     </Box> */}
      {/*   </Tab> */}
      {/*   <Tab title="Direct debit"> */}
      {/*     <Box pad="medium" align="center"> */}
      {/*       {sources && sources.length > 0 && ( */}
      {/*         <Box direction="row" gap="medium"> */}
      {/*           <Box> */}
      {/*             <Text>{sources[0].bankName}</Text> */}
      {/*             <Text>{sources[0].routingNumber}</Text> */}
      {/*             <Text>{sources[0].last4}</Text> */}
      {/*             <Text>{sources[0].status}</Text> */}
      {/*           </Box> */}
      {/*           <Box> */}
      {/*             <Button */}
      {/*               primary */}
      {/*               onClick={async () => { */}
      {/*                 await deleteSource(sources[0].id); */}
      {/*                 await sleep(2000); */}
      {/*                 fetchSources(); */}
      {/*               }} */}
      {/*               label={ */}
      {/*                 <FormattedText */}
      {/*                   id="dashboard.payment.remove-direct-debit" */}
      {/*                   defaultMessage="Remove bank account" */}
      {/*                   color="light-2" */}
      {/*                 /> */}
      {/*               } */}
      {/*             /> */}
      {/*           </Box> */}
      {/*         </Box> */}
      {/*       )} */}

      {/*       {(!sources || sources.length === 0) && ( */}
      {/*         <Box gap="small"> */}
      {/*           <Button */}
      {/*             primary */}
      {/*             label={ */}
      {/*               <FormattedText */}
      {/*                 id="dashboard.payment.direct-debit" */}
      {/*                 defaultMessage="Connect your bank account" */}
      {/*                 color="light-2" */}
      {/*               /> */}
      {/*             } */}
      {/*             onClick={() => plaidHandler.open()} */}
      {/*           /> */}
      {/*           {isDev && ( */}
      {/*             <Button */}
      {/*               outline */}
      {/*               label={ */}
      {/*                 <FormattedText */}
      {/*                   id="dashboard.payment.direct-debit" */}
      {/*                   defaultMessage="(dev) Add a SUCCESSFUL card" */}
      {/*                 /> */}
      {/*               } */}
      {/*               onClick={async () => { */}
      {/*                 await fetch('/sources?test_account=success', { */}
      {/*                   method: 'POST', */}
      {/*                 }); */}
      {/*               }} */}
      {/*             /> */}
      {/*           )} */}
      {/*           {isDev && ( */}
      {/*             <Button */}
      {/*               outline */}
      {/*               label={ */}
      {/*                 <FormattedText */}
      {/*                   id="dashboard.payment.direct-debit" */}
      {/*                   defaultMessage="(dev) Add an INSUFFICIENT_FUNDS card" */}
      {/*                 /> */}
      {/*               } */}
      {/*               onClick={async () => { */}
      {/*                 await fetch('/sources?test_account=failure', { */}
      {/*                   method: 'POST', */}
      {/*                 }); */}
      {/*               }} */}
      {/*             /> */}
      {/*           )} */}
      {/*         </Box> */}
      {/*       )} */}
      {/*     </Box> */}
      {/*   </Tab> */}
      {/* </Tabs> */}
    </Box>
  );
}

export default PaymentForm;
