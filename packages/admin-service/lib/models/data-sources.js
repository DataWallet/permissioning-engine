import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: string
 * title: string
 * name: string
 * description: string
 * }} DataSource
 *
 * @returns {DataSource}
 */
export const dataSource = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    title: row.title,
    name: row.title,
    description: row.description,
  };
};

export async function get(id) {
  const result = await query(
    `
    SELECT *
    FROM ${postgresSchema}data_sources
    WHERE id=$1
    `,
    [id],
  );
  return dataSource(result.rows[0]);
}

export async function getAll({companyId}) {
  const result = await query(
    `
    SELECT *
    FROM ${postgresSchema}data_sources
    WHERE company_id=$1
    `,
    [companyId],
  );
  return result.rows.map(dataSource);
}

export async function create({title, description, companyId}) {
  return withTransaction(async transactionQuery => {
    const result = await transactionQuery(
      `
      INSERT INTO ${postgresSchema}data_sources
      (title, description, company_id)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [
        title,
        description || null, // prevent saving empty string
        companyId,
      ],
    );
    const ds = dataSource(result.rows[0]);
    await transactionQuery(
      `
      UPDATE ${postgresSchema}data_display_orders
      SET data_sources = array_append(data_sources, $2)
      WHERE company_id = $1
      `,
      [companyId, ds.id],
    );
    return ds;
  });
}

export async function edit({id, title, description}) {
  const result = await query(
    `
    UPDATE ${postgresSchema}data_sources
    SET title=$2, description=$3
    WHERE id=$1
    RETURNING *
    `,
    [
      id,
      title,
      description || null, // prevent saving empty string
    ],
  );
  return dataSource(result.rows[0]);
}

/**
 *
 * @param {{id: string}} param
 */
export async function deleteDataSource({id}) {
  await query(
    `
    DELETE
    FROM ${postgresSchema}data_sources
    WHERE id=$1
   `,
    [id],
  );
  return {id};
}
