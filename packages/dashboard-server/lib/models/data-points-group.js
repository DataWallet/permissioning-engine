import {query} from '../services/database/query';

/**
 *
 * @typedef {{
 * id: serial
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
  const result = await query('SELECT * FROM data_points_group');
  return result.rows.map(dataPointsGroup);
}

export async function create({title, description, dataObjectId}) {
  const result = await query(
    `INSERT INTO data_points_group
                             (title, description, data_object_id)
                             VALUES ($1, $2, $3)
                             RETURNING *`,
    [title, description, dataObjectId],
  );
  return dataPointsGroup(result.rows[0]);
}

export async function edit({id, title, description}) {
  const result = await query(
    `UPDATE data_points_group
              SET title=$1, description=$2
              WHERE id=$3
              RETURNING *`,
    [title, description, id],
  );
  return dataPointsGroup(result.rows[0]);
}

export async function deleteDataPoints({id}) {
  await query(
    `
    DELETE
    FROM use_case_data_points_group
    WHERE data_points_group_id=$1;
   `,
    [id],
  );
  await query(
    `
    DELETE
    FROM data_points_group
    WHERE id=$1
   `,
    [id],
  );
  return {id};
}
