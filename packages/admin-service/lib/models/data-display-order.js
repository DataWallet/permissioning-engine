/* eslint-disable no-return-assign */
import keys from 'lodash/keys';
import values from 'lodash/values';
import {query} from '@datawallet/common/node/postgres/query';
import {expand} from '../utils/helpers';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: string
 * companyId: string
 * useCases: number[]
 * useCaseCategories: string[]
 * dataSources: string[]
 * dataPointsGroup: string[]
 * }} DataDisplayOrder
 * @returns {DataDisplayOrder}
 * */
const dataDisplayOrder = row => {
  if (!row) {
    return null;
  }

  return {
    id: String(row.id),
    companyId: row.company_id,
    dataSources: row.data_sources,
    dataPointsGroup: row.data_points_group,
    useCaseCategories: row.use_case_categories,
    useCases: row.use_cases,
  };
};

const TABLE_NAMES_MAP = {
  dataSources: 'data_sources',
  dataPointsGroup: 'data_points_group',
  useCaseCategories: 'use_case_categories',
  useCases: 'use_cases',
};

export async function create({companyId, ...data}) {
  const columns = keys(data);
  const result = await query(
    `
    INSERT INTO ${postgresSchema}data_display_orders
    (company_id, ${columns.map(x => TABLE_NAMES_MAP[x]).join(', ')})
    VALUES ${expand([[companyId].concat(columns)])}
    ON CONFLICT(company_id) DO NOTHING
    RETURNING *
    `,
    [companyId, ...columns.map(x => data[x])],
  );
  return dataDisplayOrder(result.rows[0]);
}

export async function edit({companyId, ...data}) {
  let index = 1;
  const columnMap = keys(data)
    .map(d => `${TABLE_NAMES_MAP[d]} = $${(index += 1)}`)
    .join(', ');
  const result = await query(
    `
    UPDATE ${postgresSchema}data_display_orders
    SET ${columnMap}
    WHERE company_id = $1
    RETURNING *
    `,
    [companyId, ...values(data)],
  );
  return dataDisplayOrder(result.rows[0]);
}

export async function getAllByCompanyId(companyId) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}data_display_orders
    WHERE company_id = $1
    LIMIT 1
  `,
    [companyId],
  );
  const found = Boolean(result.rows[0]);
  if (!found) {
    return create({
      companyId,
      dataSources: [],
      dataPointsGroup: [],
      useCaseCategories: [],
      useCases: [],
    });
  }
  return dataDisplayOrder(result.rows[0]);
}
