import React from 'react';
import Plaid from '@datawallet/ui/providers/plaid';
import Stripe from '@datawallet/ui/providers/stripe';
import {isProduction, isLive} from '@datawallet/constants/environment';
import Authentication from './authentication';
import User from './user';
import Activity from './activity';
import Company from './company';
import Theme from './theme';
import Webhooks from './providers/webhooks';
import Trello from './providers/trello';
import Salesforce from './providers/salesforce';
import Hubspot from './providers/hubspot';
import UseCaseCategories from './use-case-categories';
import UseCase from './use-cases';
import DataPointGroups from './data-point-groups';
import DataSources from './data-sources';
import DataDisplayOrder from './data-display-order';
import Team from './team';
import Draft from './draft';
import Notification from './notifications';
import BusinessCategories from './business-categories';
import Onboarding from './onboarding';
import Subscription from './subscription';
import PaymentMethods from './payment-methods';
import Plans from './plans';
import Invoices from './invoices';
import Matrix from './matrix';

const INTEGRATION_PROVIDERS = [Webhooks, Trello, Salesforce, Hubspot];

const ALL_PROVIDERS = [
  Notification,
  Onboarding,
  Authentication,
  Activity,
  User,
  Company,
  Theme,
  DataDisplayOrder,
  UseCaseCategories,
  UseCase,
  DataPointGroups,
  DataSources,
  Team,
  Draft,
  BusinessCategories,
  [
    Plaid,
    {
      clientName: 'Datawallet',
      // eslint-disable-next-line
      env: isProduction ? 'development' : isLive ? 'development' : 'sandbox',
      apiVersion: 'v2',
      key: process.env.PLAID_PUBLIC_KEY,
      product: ['auth', 'transactions'],
    },
  ],
  [
    Stripe,
    {
      pubKey: process.env.STRIPE_PUBLIC_KEY,
    },
  ],
  Subscription,
  PaymentMethods,
  Plans,
  Invoices,
  Matrix,
  ...INTEGRATION_PROVIDERS,
];

export default function CombinedProvider(props) {
  return ALL_PROVIDERS.reduceRight((children, Container) => {
    let Provider;
    let options = {};
    if (Array.isArray(Container)) {
      [{Provider}, options] = Container;
    } else {
      ({Provider} = Container);
    }
    return <Provider initialState={options}>{children}</Provider>;
  }, props.children);
}
