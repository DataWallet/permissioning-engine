import Stripe from 'stripe';

const allDemoAccounts = [
  ['2847c287-f0f1-4c62-a395-00035ab77b5f', 'DK Demo Env 1', 'dk@demo1.com'],
  ['355d3ad9-3631-4bea-b67d-b719d7d52644', 'DK Demo Env 2', 'dk@demo2.com'],
  ['69d71ac5-67b7-4d9e-b2df-dbcc53696e61', 'Doug Demo Env 1', 'doug@demo1.com'],
  ['29e90c27-3ddd-4b67-b92e-a60774c70c62', 'Doug Demo Env 2', 'doug@demo2.com'],
  ['962618f9-8d12-4647-9cac-3314eb7eb257', 'IO Autos', 'admin@io-autos.com'],
  [
    '76984ffc-b2c1-455e-82fb-fed35caba5d2',
    'Jeremy Demo Env 1',
    'jeremy@demo1.com',
  ],
  [
    'ffc10b48-99b7-43ab-9904-9d3f700b3464',
    'Jeremy Demo Env 2',
    'jeremy@demo2.com',
  ],
  ['26b1d163-fe36-45cc-85e2-0cb2d0349a57', 'Josh Demo Env 1', 'josh@demo1.com'],
  ['e62f5e45-97ff-4ed8-81e1-9c387809e64d', 'Josh Demo Env 2', 'josh@demo2.com'],
  [
    'c20a3b65-8d4b-4716-b357-91cbab1b8068',
    'Serafin Demo Env 1',
    'serafin@demo1.com',
  ],
  [
    '8157f8ff-89a7-4fe1-8853-d10ca67e3ffa',
    'Serafin Demo Env 2',
    'serafin@demo2.com',
  ],
];

const stripe = new Stripe('[redacted]', {
  apiVersion: '2020-03-02',
  protocol: 'https',
});

async function main() {
  for (const account of allDemoAccounts) {
    const [id, companyName, email, userName] = account;
    const customer = await stripe.customers.create({
      email,
      name: companyName,
      description: companyName,
      metadata: {
        datawallet_company_id: id,
        organization_owner: `${userName} <${email}>`,
      },
    });

    const subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [{plan: 'essentials_yearly'}],
      trial_from_plan: true,
      coupon: 'TjYAO7hH', // free forever coupon
    });
  }
}

main()
  .then(() => process.exit(0))
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
