import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * correlationId: string
 * logs: any[]
 * error: string
 * }} InternalError
 *
 * @returns {InternalError}
 */
const internalError = row => {
  if (!row) {
    return null;
  }

  return {
    correlationId: row.correlation_id,
    logs: row.logs,
    error: row.error,
  };
};

export const getOne = async correlationId => {
  const result = await query(
    `SELECT * FROM ${postgresSchema}internal_errors WHERE correlation_id = $1`,
    [correlationId],
  );
  return internalError(result.rows[0]);
};

export async function saveError({
  correlationId,
  logs,
  originalMessage,
  errorMessage,
  errorStack,
}) {
  await query(
    `INSERT INTO ${postgresSchema}internal_errors
      (correlation_id, logs, original_message, error_message, error_stack)
      VALUES (
        $1,
        $2,
        $3,
        $4,
        $5
      )`,
    [correlationId, logs, originalMessage, errorMessage, errorStack],
  );
}
