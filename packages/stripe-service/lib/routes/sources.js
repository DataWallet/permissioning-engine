import {Router} from 'express';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import {withTransaction} from '@datawallet/common/node/postgres/query';
import Subscription from '../models/subscription';
import Source from '../models/source';
import Company from '../models/company';
import {stripe, plaid} from '../config';
import {updatePlanForCustomer} from './plans';
import Plan from '../models/plan';
import {payLatestInvoice} from './invoices';
import getPaginatedStripeData from '../utils/get-paginated-stripe-data';

const OK_ERRORS = {
  BANK_ACCOUNT_EXISTS: 'bank_account_exists',
};

async function createSourceIfNeededFromPublicToken({
  publicToken,
  accountId,
  stripeCustomerId,
}) {
  const {access_token: accessToken} = await plaid.exchangePublicToken(
    publicToken,
  );
  const {
    stripe_bank_account_token: sourceFromToken,
  } = await plaid.createStripeToken(accessToken, accountId);

  let source;
  try {
    source = await stripe.customers.createSource(stripeCustomerId, {
      source: sourceFromToken,
    });
  } catch (e) {
    switch (e.code) {
      // NOTE: this probably(?) only happens in DEV since we're always using
      // Plaid's stripe fake account
      case OK_ERRORS.BANK_ACCOUNT_EXISTS: {
        [source] = await getPaginatedStripeData(params =>
          stripe.customers.listSources(stripeCustomerId, params),
        );
        break;
      }
      default:
        throw e;
    }
  }

  return source;
}

async function fetchSources({stripeCustomerId}) {
  const sources = await getPaginatedStripeData(params =>
    stripe.customers.listSources(stripeCustomerId, params),
  );

  return sources.map(Source.fromStripe);
}

function getOrFetchSources({companyId}) {
  return withTransaction(async tx => {
    const company = await Company.findById(companyId, tx);
    if (!company) {
      return [];
    }
    const {stripeCustomerId} = company;
    const fromDb = await Source.findByStripeCustomerId({
      stripeCustomerId,
    });
    if (fromDb.length > 0) {
      return fromDb;
    }

    const fromStripe = await fetchSources({stripeCustomerId});
    return Promise.all(fromStripe.map(source => Source.create(source, tx)));
  });
}

export async function deleteAllSources({
  stripeCustomerId,
  sourceIdsToKeep = [],
}) {
  const allSources = await Source.findByStripeCustomerId({
    stripeCustomerId,
  });
  const sourcesToDelete = allSources.filter(
    ({id}) => !sourceIdsToKeep.includes(id),
  );
  if (sourcesToDelete.length) {
    await Promise.all(
      sourcesToDelete.map(({id}) =>
        stripe.customers.deleteSource(stripeCustomerId, id),
      ),
    );
  }
}

const router = Router();

router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    const {companyId} = req.user;
    const sources = await getOrFetchSources({companyId});
    res.json(sources);
  })
  .post('/', async (req, res) => {
    const {
      user: {companyId},
      body,
      query,
    } = req;
    let publicToken;

    if (query.test_account) {
      const resp = await plaid.sandboxPublicTokenCreate(
        'ins_3',
        ['auth', 'transactions'],
        {
          override_username: 'user_custom',
          override_password: JSON.stringify({
            override_accounts: [
              {
                type: 'depository',
                subtype: 'checking', // subtype must be checking/saving https://github.com/plaid/plaid-node/issues/164
                currency: 'USD',
                meta: {
                  name: 'Successful',
                  official_name: 'success',
                },
                numbers: {
                  account: '000123456789',
                  ach_routing: '110000000',
                  ach_wire_routing: '110000000',
                },
              },
              {
                type: 'depository',
                subtype: 'checking',
                currency: 'USD',
                starting_balance: 1,
                force_available_balance: 1,
                meta: {
                  name: 'Insufficient Funds',
                  official_name: 'failure',
                },
                numbers: {
                  account: '000222222227', // why doesn't this work
                  ach_routing: '110000000',
                  ach_wire_routing: '110000000',
                },
              },
            ],
          }),
        },
      );
      publicToken = resp.public_token;
    } else {
      publicToken = req.body.publicToken;
    }

    const {plan: selectedPlan /* , publicToken, accountId */} = body;

    let accountId;
    if (query.test_account) {
      const {access_token: accessToken} = await plaid.exchangePublicToken(
        publicToken,
      );
      const {accounts} = await plaid.getAccounts(accessToken);
      accountId = accounts.find(a => a.official_name === query.test_account)
        .account_id;
    } else {
      accountId = req.body.accountId;
    }

    if (!publicToken) {
      res.status(403).json({
        status: 403,
        error: "Plaid's publicToken is missing",
      });
      return;
    }

    if (!accountId) {
      res.status(403).json({
        status: 403,
        error: "Plaid's accountId is missing",
      });
      return;
    }

    if (!selectedPlan || !selectedPlan.id) {
      res.status(403).json({
        status: 403,
        error: 'Plan id is missing',
      });
      return;
    }

    const [
      plan,
      {id: subscriptionId, stripeCustomerId, planId: oldPlanId},
    ] = await Promise.all([
      Plan.getOne(selectedPlan.id),
      Subscription.findByCompanyId({companyId}),
    ]);

    try {
      const source = await createSourceIfNeededFromPublicToken({
        publicToken,
        stripeCustomerId,
        accountId,
      });
      await payLatestInvoice({stripeCustomerId, source});
      await updatePlanForCustomer({
        subscriptionId,
        oldPlanId,
        newPlan: plan,
        source,
      });

      res.sendStatus(204);
    } catch (e) {
      console.error(e);
      res.status(500).json({
        status: 500,
        error: 'Something went wrong, you were not charged.',
      });
    }
  })
  .delete('/', async (req, res) => {
    const {
      user: {companyId},
      body: {id},
    } = req;
    const {stripeCustomerId} = await Company.findById(companyId);

    await stripe.customers.deleteSource(stripeCustomerId, id);

    res.sendStatus(204);
  });

export default router;
