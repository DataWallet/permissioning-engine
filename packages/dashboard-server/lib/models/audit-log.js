import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: number
 * log: {[x: string]: any}
 * }} AuditLog
 * @returns {AuditLog}
 * */
const auditLog = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    log: row.log,
  };
};

export const getAll = async () => {
  const result = await query(`SELECT * FROM ${postgresSchema}audit_log`);
  return result.rows.map(auditLog);
};

export const getOne = async id => {
  const result = await query(
    `SELECT * FROM ${postgresSchema}audit_log WHERE id = $1`,
    [id],
  );
  return auditLog(result.rows[0]);
};
