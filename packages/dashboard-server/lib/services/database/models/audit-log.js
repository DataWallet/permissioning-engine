import {query} from '../query';

const auditLog = row => {
  return {
    id: row.id,
    log: row.log,
  };
};

export const getAll = async () => {
  const result = await query('SELECT * FROM audit_log');
  return result.rows.map(auditLog);
};

export const getOne = async id => {
  const result = await query(`SELECT * FROM audit_log WHERE id = $1`, [id]);
  return auditLog(result.rows[0]);
};

/**
 *
 * @typedef {{
 * id: number
 * log: jsonb
 * }} AuditLog
 */
