import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: string
 * created_at: timestamp
 * companyId: string
 * description: string
 * current: boolean
 * draftJson: {[x: string]: any}
 * }} Draft
 * @returns {Draft}
 * */
const draft = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    description: row.description,
    createdAt: row.created_at,
    current: row.current,
    draftJson: row.draft_json,
  };
};

export async function getAll({companyId}) {
  const result = await query(
    `
      SELECT * FROM ${postgresSchema}draft WHERE company_id = $1
    `,
    [companyId],
  );
  return result.rows.map(draft);
}

export async function create({companyId, draftJson, description}) {
  await query(
    `
    UPDATE  ${postgresSchema}draft
    SET current=false
    WHERE current=true
    `,
  );
  const result = await query(
    `
    INSERT INTO ${postgresSchema}draft
    (company_id, description, draft_json, current)
    VALUES ($1, $2, $3, true)
    RETURNING *
    `,
    [companyId, description, draftJson],
  );

  return draft(result.rows[0]);
}
