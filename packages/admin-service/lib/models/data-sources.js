import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: number
 * name: string
 * description: string
 * }} DataSource
 *
 * @returns {DataSource}
 */
const dataSource = row => {
  if (!row) {
    return null;
  }

  return {
    id: String(row.id),
    name: row.name,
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

export async function getAll() {
  const result = await query(
    `
    SELECT *
    FROM ${postgresSchema}data_sources
    `,
  );
  return result.rows.map(dataSource);
}

export async function create({name, description, companyId}) {
  return withTransaction(async transactionQuery => {
    const result = await transactionQuery(
      `
      INSERT INTO ${postgresSchema}data_sources
      (name, description)
      VALUES ($1, $2)
      RETURNING *
      `,
      [name, description],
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

export async function edit({id, name, description}) {
  const result = await query(
    `
    UPDATE ${postgresSchema}data_sources
    SET name=$2, description=$3
    WHERE id=$1
    RETURNING *
    `,
    [id, name, description],
  );
  return dataSource(result.rows[0]);
}

/**
 *
 * @param {{id: string}} param0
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
