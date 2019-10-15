import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: number
 * title: string
 * description: string
 * dataObjectId: string
 * }} DataPointsGroup
 *
 * @returns {DataPointsGroup}
 */
export const dataPointsGroup = row => {
  if (!row) {
    return null;
  }

  return {
    id: String(row.id),
    title: row.title,
    dataObjectId: row.data_object_id,
    description: row.description,
  };
};

export async function getAll() {
  const result = await query(
    `SELECT * FROM ${postgresSchema}data_points_group`,
  );
  return result.rows.map(dataPointsGroup);
}

export async function create({title, description, dataObjectId, companyId}) {
  return withTransaction(async transactionQuery => {
    const result = await transactionQuery(
      `
      INSERT INTO ${postgresSchema}data_points_group
      (title, description, data_object_id)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [title, description, dataObjectId],
    );

    const dpg = dataPointsGroup(result.rows[0]);
    await transactionQuery(
      `
      UPDATE ${postgresSchema}data_display_orders
      SET data_points_group = array_append(data_points_group, $2)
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
    UPDATE ${postgresSchema}data_points_group
    SET title=$1, description=$2
    WHERE id=$3
    RETURNING *
    `,
    [title, description, id],
  );
  return dataPointsGroup(result.rows[0]);
}

export async function deleteDataPoints({id}) {
  return withTransaction(async transactionQuery => {
    await transactionQuery(
      `
      DELETE
      FROM ${postgresSchema}use_case_data_points_group
      WHERE data_points_group_id=$1;
    `,
      [id],
    );
    await transactionQuery(
      `
      DELETE
      FROM ${postgresSchema}data_points_group
      WHERE id=$1
    `,
      [id],
    );
    return {id};
  });
}
