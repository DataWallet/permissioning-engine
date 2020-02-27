import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 * @typedef {{
 * id: string
 * registrationInitialTier: string
 * registrationInitialIntent: string
 * }} ActivationToken
 *
 * @returns {Activationtoken}
 */
export const activationToken = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    registrationInitialIntent: row.registration_initial_intent,
    registrationInitialTier: row.registration_initial_tier,
  };
};

export const createActivationToken = async (tier, intent, sql = query) => {
  const result = await sql(
    `INSERT INTO ${postgresSchema}activation_tokens
    (registration_initial_tier, registration_initial_intent)
    VALUES
    ($1, $2)
    RETURNING *
    `,
    [tier, intent],
  );

  return activationToken(result.rows[0]);
};

export const getById = async (id, sql = query) => {
  const result = await sql(
    `
    SELECT * FROM ${postgresSchema}activation_tokens
    WHERE id = $1
    LIMIT 1
    `,
    [id],
  );
  return activationToken(result.rows[0]);
};

export const activateTokenForUser = async (userId, sql = query) => {
  await sql(
    `
    DELETE FROM ${postgresSchema}activation_tokens t
    USING ${postgresSchema}users u
    WHERE (
      u.confirm_token = t.id
      AND u.id = $1
    )
  `,
    [userId],
  );
};
