import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

export const EMAIL_TYPES = {
  INVITE: 'INVITE',
  RESET_PASSWORD: 'RESET_PASSWORD',
  INTEGRATION_ERROR: 'INTEGRATION_ERROR',
  REGISTER: 'REGISTER',
  NEW_COMPANY: 'NEW_COMPANY',
};

/**
 *
 * @typedef {{
 * userId: string
 * type: string
 * sentAt: Date
 * }} SentEmail
 * @returns {SentEmail}
 * */
const sentEmail = row => {
  if (!row) {
    return null;
  }

  return {
    userId: row.user_id,
    type: row.email_type,
    sentAt: row.sent_at,
  };
};

export async function getAllByUserId(userId) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}user_emails_sent
    WHERE user_id = $1
    `,
    [userId],
  );
  return result.rows.map(sentEmail);
}

/**
 *
 * @param {string} userId
 * @param {keyof EMAIL_TYPES} emailType
 */
export async function getByUserIdAndType(userId, emailType) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}user_emails_sent
    WHERE user_id = $1
    AND email_type = $2
    LIMIT 1
    `,
    [userId, emailType],
  );
  return sentEmail(result.rows[0]);
}

/**
 *
 * @param {string} userId
 * @param {keyof EMAIL_TYPES} emailType
 */
export async function updateSentAt(userId, emailType) {
  const result = await query(
    `
    INSERT INTO ${postgresSchema}user_emails_sent
    (user_id, email_type, sent_at)
    VALUES ($1, $2, now())
    ON CONFLICT (user_id, email_type) DO UPDATE SET sent_at = now()
    `,
    [userId, emailType],
  );
  return sentEmail(result.rows[0]);
}
