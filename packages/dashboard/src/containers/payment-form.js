import {Box} from 'grommet';
import * as R from 'ramda';
import Checkout, {
  CHOOSE_PAYMENT_AND_FILL,
  REVIEW_PLAN_AND_PAYMENT,
  PAYMENT_SCREEN,
} from '@datawallet/ui/components/dashboard/checkout';
import React, {useEffect, useState} from 'react';

import Spinner from '@datawallet/ui/components/spinner';

import Authentication from '../state/authentication';
import Company from '../state/company';
import PaymentMethods from '../state/payment-methods';
import Subscription from '../state/subscription';
import Plans from '../state/plans';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const byId = R.pipe(R.groupBy(R.prop('id')), R.map(R.head));

function PaymentForm({onClose}) {
  const [plansById, setPlansById] = useState(null);
  const {fetch} = Authentication.useContainer();
  const {company, fetchCompany} = Company.useContainer();
  const {plans, fetchPlans} = Plans.useContainer();
  const {subscription, fetchSubscription} = Subscription.useContainer();
  const {
    paymentMethods,
    fetchPaymentMethods,
    // fetchSources,
    sources,
    // deleteSource,
  } = PaymentMethods.useContainer();

  useEffect(() => {
    if (!company) {
      fetchCompany();
    }
  }, [fetchCompany, company]);

  useEffect(() => {
    if (!plans) {
      fetchPlans();
    }
  }, [fetchPlans, plans]);

  useEffect(() => {
    if (!plans) {
      return;
    }
    setPlansById(byId(plans));
  }, [plans, setPlansById]);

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

  if (!subscription || !plansById) {
    return (
      <Box align="center" pad="xlarge" justify="center">
        <Spinner color="primary" size="48px" />
      </Box>
    );
  }

  const essentialsMonthly =
    plansById[process.env.STRIPE_PLAN_ID_ESSENTIALS_MONTHLY] || {};
  const essentialsYearly =
    plansById[process.env.STRIPE_PLAN_ID_ESSENTIALS_YEARLY] || {};
  const professionalMonthly =
    plansById[process.env.STRIPE_PLAN_ID_PROFESSIONAL_MONTHLY] || {};
  const professionalYearly =
    plansById[process.env.STRIPE_PLAN_ID_PROFESSIONAL_YEARLY] || {};

  return (
    <Box>
      <Checkout
        subscription={subscription}
        paymentMethods={paymentMethods}
        sources={sources}
        onCheckout={handleCheckout}
        onClose={onClose}
        plans={{
          essentials_monthly: {
            id: essentialsMonthly.id,
            monthlyCost: essentialsMonthly.amount / 100,
          },
          essentials_yearly: {
            id: essentialsYearly.id,
            yearlyCost: essentialsYearly.amount / 100,
          },
          professional_monthly: {
            id: professionalMonthly.id,
            monthlyCost: professionalMonthly.amount / 100,
          },
          professional_yearly: {
            id: professionalYearly.id,
            yearlyCost: professionalYearly.amount / 100,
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
