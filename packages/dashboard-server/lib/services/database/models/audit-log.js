import {query} from '../query';

export const getAll = async () => {
  const {results} = await query('SELECT * FROM audit_logs');
  return results;
};

export const getOne = async id => {
  // TODO: Return an audit-log
  const {result} = await query(`SELECT * FROM audit_logs WHERE id = $1`, [id]);
  return result;
};

/**
 *
 * @typedef {{
 * id: number
 * log: jsonb
 * }} AuditLog
 */

/**
 *
 * @param {AuditLog} param0
 */
const auditLog = ({id, log}) => {
  return {
    id,
    log,
  };
};

export default auditLog;
