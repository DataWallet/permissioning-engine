CREATE TABLE ${schema}subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES ${schema}companies(id),
  stripe_customer_id CHAR(18) NOT NULL,
  stripe_subscription_id CHAR(18) NOT NULL,
  status text
);

CREATE INDEX ON ${schema}subscriptions(company_id);
CREATE INDEX ON ${schema}subscriptions(stripe_customer_id);
CREATE INDEX ON ${schema}subscriptions(stripe_subscription_id);
