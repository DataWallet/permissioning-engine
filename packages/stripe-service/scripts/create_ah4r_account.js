import Stripe from 'stripe';

const allDemoAccounts = [
  [
    'ad5e8717-3c21-45cf-ac5c-f2b7973f7608',
    'American Homes 4 Rent',
    'joshua@datawallet.com',
    'Joshua Hawthorne-Madell',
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
      trial_end: 'now',
      coupon: 'MtVMPL5g', // one year for free
      backdate_start_date: new Date('2020-01-01T00:00:00.000Z'),
      billing_cycle_anchor: new Date('2021-01-01T00:00:00.000Z'),
    });
  }
}

main()
  .then(() => process.exit(0))
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
