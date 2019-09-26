import {query} from '../services/database/query';

/**
 *
 * @typedef {{
 * id: serial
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
    FROM data_sources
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
    FROM data_sources
    `,
  );
  return result.rows.map(dataSource);
}

export async function create({name, description}) {
  const result = await query(
    `INSERT INTO data_sources
    (name, description)
    VALUES ($1, $2)
    RETURNING *
    `,
    [name, description],
  );

  return dataSource(result.rows[0]);
}

export async function edit({id, name, description}) {
  const result = await query(
    `
    UPDATE data_sources
    SET name=$2, description=$3
    WHERE id=$1
    RETURNING *
    `,
    [id, name, description],
  );
  return dataSource(result.rows[0]);
}

export async function deleteDataSource({id}) {
  await query(
    `
    DELETE
    FROM data_sources
    WHERE id=$1
   `,
    [id],
  );
  return {id};
}
