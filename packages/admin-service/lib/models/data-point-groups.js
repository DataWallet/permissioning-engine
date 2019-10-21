import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: string
 * title: string
 * description: string
 * dataObjectId: string
 * }} DataPointGroups
 *
 * @returns {DataPointGroups}
 */
export const dataPointGroups = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    title: row.title,
    dataObjectId: row.data_object_id,
    description: row.description,
  };
};

export async function getAll({companyId}) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}data_point_groups WHERE company_id=$1`,
    [companyId],
  );
  return result.rows.map(dataPointGroups);
}

export async function create({title, description, dataObjectId, companyId}) {
  return withTransaction(async transactionQuery => {
    const result = await transactionQuery(
      `
      INSERT INTO ${postgresSchema}data_point_groups
      (title, description, data_object_id, company_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
      [title, description, dataObjectId, companyId],
    );

    const dpg = dataPointGroups(result.rows[0]);
    await transactionQuery(
      `
      UPDATE ${postgresSchema}data_display_orders
      SET data_point_groups = array_append(data_point_groups, $2)
      WHERE company_id = $1
      `,
      [companyId, dpg.id],
    );
    return dpg;
  });
}

export async function edit({id, title, description}) {
  const result = await query(
    `
    UPDATE ${postgresSchema}data_point_groups
    SET title=$1, description=$2
    WHERE id=$3
    RETURNING *
    `,
    [title, description, id],
  );
  return dataPointGroups(result.rows[0]);
}

export async function deleteDataPoints({id}) {
  return withTransaction(async transactionQuery => {
    await transactionQuery(
      `
      DELETE
      FROM ${postgresSchema}use_case_data_point_groups
      WHERE data_point_groups_id=$1;
    `,
      [id],
    );
    await transactionQuery(
      `
      DELETE
      FROM ${postgresSchema}data_point_groups
      WHERE id=$1
    `,
      [id],
    );
    return {id};
  });
}
