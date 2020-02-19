import addDays from 'date-fns/addDays';
import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: string
 * name: string
 * settings: {[x: string]: any}
 * personalization: {[x: string]: any}
 * createdAt: Date
 * }} Company
 * @returns {Company}
 * */
const company = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    settings: row.settings,
    personalization: row.personalization,
    createdAt: row.created_at,
    trialEnds: row.trial_ends,
    // TODO: refactor and remove when Marcos work is done
    planId: PLAN_IDS.TIER_1,
    planExpires: addDays(new Date(), 7),
    subscriptionStatus: row.subscription_status,
    stripeCustomerId: row.stripe_customer_id,
  };
};

export async function findById(id) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}companies WHERE id = $1
    LIMIT 1
  `,
    [id],
  );
  return company(result.rows[0]);
}

export async function findByUserId(userId) {
  const result = await query(
    `
    SELECT c.* FROM ${postgresSchema}companies c
    INNER JOIN ${postgresSchema}users u
            ON u.company_id = c.id
    WHERE u.id = $1
    LIMIT 1
  `,
    [userId],
  );

  return company(result.rows[0]);
}

export async function countUsersById(companyId) {
  const result = await query(
    `
    SELECT COUNT(u.*) FROM ${postgresSchema}companies c
    INNER JOIN ${postgresSchema}users u
    ON u.company_id = c.id
    WHERE c.id = $1
  `,
    [companyId],
  );

  return result.rows[0];
}

export async function updatePersonalization(companyId, json) {
  const result = await query(
    `
    UPDATE ${postgresSchema}companies
    SET personalization = $2
    WHERE id = $1
    RETURNING *
  `,
    [companyId, json],
  );
  return company(result.rows[0]);
}

export async function updateSettings(companyId, json) {
  const result = await query(
    `
    UPDATE ${postgresSchema}companies
    SET settings = $2
    WHERE id = $1
    RETURNING *
  `,
    [companyId, json],
  );
  return company(result.rows[0]);
}

export async function updateTrialEnds(companyId, newTrialEnds) {
  const result = await query(
    `
    UPDATE ${postgresSchema}companies
    SET trial_ends = $2
    WHERE id = $1
    RETURNING *
  `,
    [companyId, newTrialEnds],
  );
  return company(result.rows[0]);
}

export async function createCompany({name}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}companies
      (name) VALUES ($1)
      RETURNING *`,
    [name],
  );
  return company(result.rows[0]);
}

export async function createCompanyWithId({id, name}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}companies
      (id, name) VALUES ($1, $2)
      RETURNING *`,
    [id, name],
  );
  return company(result.rows[0]);
}
