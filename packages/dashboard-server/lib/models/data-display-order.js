/* eslint-disable no-return-assign */
import keys from 'lodash/keys';
import values from 'lodash/values';
import {query} from '../services/database/query';

/**
 *
 * @typedef {{
 * id: string
 * companyId: string
 * useCases: [x: number]
 * useCaseCategories: [x: string]
 * dataSources: [x: string]
 * dataPointsGroup: [x: string]
 * }} DataDisplayOrder
 * @returns {DataDisplayOrder}
 * */
const dataDisplayOrder = row => {
  if (!row) {
    return null;
  }

  return {
    id: String(row.id),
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

export async function getAll() {
  const result = await query(
    `
    SELECT * FROM data_display_orders
  `,
  );
  return dataDisplayOrder(result.rows[0]);
}

export async function create({companyId, ...data}) {
  let index = 1;
  const columnMap = keys(data)
    .map(d => `${TABLE_NAMES_MAP[d]} = $${(index += 1)}`)
    .join(', ');
  const result = await query(
    `
    UPDATE data_display_orders
    SET ${columnMap}
    WHERE company_id = $1
    RETURNING *
    `,
    [companyId, ...values(data)],
  );
  return dataDisplayOrder(result.rows[0]);
}

export async function edit({companyId, ...data}) {
  let index = 1;
  const columnMap = keys(data)
    .map(
      d =>
        `${TABLE_NAMES_MAP[d]} = ${
          TABLE_NAMES_MAP[d]
        } || $${(index += 1)}::jsonB`,
    )
    .join(', ');

  const result = await query(
    `
    UPDATE data_display_orders
    SET ${columnMap}
    WHERE company_id = $1
    RETURNING *
    `,
    [companyId, ...values(data)],
  );
  return dataDisplayOrder(result.rows[0]);
}
