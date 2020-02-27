import {Router} from 'express';
import jwtAuthenticate from '@datawallet/admin-service/lib/utils/jwt-authenticate'; // eslint-disable-line
import Subscription from '../models/subscription';
import Source from '../models/source';
import Company from '../models/company';
import {stripe, plaid} from '../config';
import {payLatestInvoice} from './payment-methods';

const router = Router();

router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    const {companyId} = req.user;
    res.json(await Source.findByCompanyId({companyId}));
  })
  .post('/', async (req, res) => {
    const {
      user: {companyId},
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

    const {access_token: accessToken} = await plaid.exchangePublicToken(
      publicToken,
    );

    let accountId;
    if (query.test_account) {
      const {accounts} = await plaid.getAccounts(accessToken);
      accountId = accounts.find(a => a.official_name === query.test_account)
        .account_id;
    } else {
      accountId = req.body.accountId;
    }

    const {stripe_bank_account_token: source} = await plaid.createStripeToken(
      accessToken,
      accountId,
    );

    const {stripeCustomerId} = await Subscription.findByCompanyId({companyId});

    await stripe.customers.createSource(stripeCustomerId, {
      source,
    });

    const invoice = await payLatestInvoice({stripeCustomerId});
    console.log(invoice);

    res.sendStatus(204);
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
