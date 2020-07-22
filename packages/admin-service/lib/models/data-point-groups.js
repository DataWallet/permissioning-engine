import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';
import {dataSource as dataSourceModel} from './data-sources';
import {expand, flatten} from '../utils/helpers';

/**
 *
 * @typedef {{
 * id: string
 * title: string
 * name: string
 * description: string
 * externalId: string
 * ccpaPITag: string
 * requiredMessage: string
 * dataSources: import('./data-sources').DataSource[]
 * businessCategories: import('./businsess-categories').BusinessCategories[]
 * }} DataPointGroups
 * @returns {DataPointGroups}
 */
export const dataPointGroups = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    title: row.title,
    name: row.title,
    externalId: row.external_id,
    ccpaPITag: row.ccpa_pi_tag,
    requiredMessage: row.required_message,
    description: row.description,
    dataSources: (row.data_sources || []).map(dataSourceModel),
    businessCategories: (row.business_categories || []).map(
      ({category_type: categoryType, category_id: id}) => ({
        id,
        categoryType,
      }),
    ),
  };
};

/**
 *
 * @param {{companyId: string}} param0
 * @returns {Promise<DataPointGroups[]>}
 */
export async function getAll({companyId}) {
  const result = await query(
    `
    SELECT dpg.*,
    (
      SELECT json_agg(ds.*)
      FROM ${postgresSchema}data_sources ds
      JOIN ${postgresSchema}data_point_groups_data_sources dpgds ON ds.id=dpgds.data_source_id
      where dpg.id=dpgds.data_point_group_id
    ) as data_sources,
    (
      SELECT json_agg(
        json_build_object(
          'category_id', dpgbc.business_category_id,
          'category_type', dpgbc.business_category_type
        )
      )
      FROM admin_service.data_point_groups_business_categories dpgbc
      WHERE dpgbc.data_point_group_id = dpg.id
    ) as business_categories
    FROM ${postgresSchema}data_point_groups dpg
    WHERE company_id=$1
    `,
    [companyId],
  );
  return result.rows.map(dataPointGroups);
}

/**
 *
 * @returns {Promise<DataPointGroups>}
 */
export async function create({
  title,
  description,
  externalId,
  ccpaPITag,
  requiredMessage,
  businessCategories,
  companyId,
  dataSources,
}) {
  return withTransaction(async transactionQuery => {
    const result = await transactionQuery(
      `
      INSERT INTO ${postgresSchema}data_point_groups
      (
        title,
        description,
        external_id,
        ccpa_pi_tag,
        required_message,
        company_id
      )
      VALUES
      ($1, $2, $3, $4, $5, $6)
      RETURNING *
      `,
      [
        title,
        description || null, // prevent saving empty string
        externalId || null, // prevent saving empty string
        ccpaPITag || null, // prevent saving empty string
        requiredMessage || null, // prevent saving empty string
        companyId,
      ],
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
    if (businessCategories.length) {
      const businessCategoriesRows = businessCategories.map(
        ({categoryType, id}) => [dpg.id, id, categoryType],
      );
      await transactionQuery(
        `
        INSERT INTO ${postgresSchema}data_point_groups_business_categories
        (data_point_group_id, business_category_id, business_category_type)
        VALUES ${expand(businessCategoriesRows)}
       `,
        flatten(businessCategoriesRows),
      );
    }

    if (dataSources.length) {
      const dataSourcesRows = dataSources.map(ds => [dpg.id, ds.id]);
      await transactionQuery(
        `
        INSERT INTO ${postgresSchema}data_point_groups_data_sources
        (data_point_group_id, data_source_id)
        VALUES ${expand(dataSourcesRows)}
       `,
        flatten(dataSourcesRows),
      );
    }
    const resp = await transactionQuery(
      `
    SELECT dpg.*,
    (
      SELECT json_agg(ds.*)
      FROM ${postgresSchema}data_sources ds
      JOIN ${postgresSchema}data_point_groups_data_sources dpgds ON ds.id=dpgds.data_source_id
      where dpg.id=dpgds.data_point_group_id
    ) as data_sources,
    (
      SELECT json_agg(
        json_build_object(
          'category_id', dpgbc.business_category_id,
          'category_type', dpgbc.business_category_type
        )
      )
      FROM admin_service.data_point_groups_business_categories dpgbc
      WHERE dpgbc.data_point_group_id = dpg.id
    ) as business_categories
    FROM ${postgresSchema}data_point_groups dpg
      WHERE id=$1
      `,
      [dpg.id],
    );
    return dataPointGroups(resp.rows[0]);
  });
}

/**
 *
 * @returns {DataPointGroups}
 */
export async function edit({
  id,
  title,
  description,
  dataSources,
  externalId,
  ccpaPITag,
  requiredMessage,
  businessCategories,
}) {
  return withTransaction(async transactionQuery => {
    await transactionQuery(
      `
    UPDATE ${postgresSchema}data_point_groups
    SET
      title=$1,
      description=$2,
      external_id=$3,
      ccpa_pi_tag=$4,
      required_message=$5
    WHERE id=$6
    `,
      [
        title,
        description || null, // prevent saving empty string
        externalId || null, // prevent saving empty string
        ccpaPITag || null, // prevent saving empty string,
        requiredMessage || null, // prevent saving empty string,
        id,
      ],
    );

    await transactionQuery(
      `
      DELETE
      FROM ${postgresSchema}data_point_groups_data_sources
      WHERE data_point_group_id=$1
      `,
      [id],
    );

    await transactionQuery(
      `
      DELETE
      FROM ${postgresSchema}data_point_groups_business_categories
      WHERE data_point_group_id=$1
      `,
      [id],
    );

    if (businessCategories.length) {
      const businessCategoriesRows = businessCategories.map(
        ({categoryType, id: categoryId}) => [id, categoryId, categoryType],
      );
      await transactionQuery(
        `
        INSERT INTO ${postgresSchema}data_point_groups_business_categories
        (data_point_group_id, business_category_id, business_category_type)
        VALUES ${expand(businessCategoriesRows)}
       `,
        flatten(businessCategoriesRows),
      );
    }
    if (dataSources.length) {
      const dataSourcesRows = dataSources.map(dpg => [id, dpg.id]);
      await transactionQuery(
        `
        INSERT INTO ${postgresSchema}data_point_groups_data_sources
        (data_point_group_id, data_source_id)
        VALUES ${expand(dataSourcesRows)}
       `,
        flatten(dataSourcesRows),
      );
    }
    const resp = await transactionQuery(
      `
    SELECT dpg.*,
    (
      SELECT json_agg(ds.*)
      FROM ${postgresSchema}data_sources ds
      JOIN ${postgresSchema}data_point_groups_data_sources dpgds ON ds.id=dpgds.data_source_id
      where dpg.id=dpgds.data_point_group_id
    ) as data_sources,
    (
      SELECT json_agg(
        json_build_object(
          'category_id', dpgbc.business_category_id,
          'category_type', dpgbc.business_category_type
        )
      )
      FROM admin_service.data_point_groups_business_categories dpgbc
      WHERE dpgbc.data_point_group_id = dpg.id
    ) as business_categories
    FROM ${postgresSchema}data_point_groups dpg
      WHERE id=$1
      `,
      [id],
    );
    return dataPointGroups(resp.rows[0]);
  });
}

/**
 *
 * @returns {Promise<{id: string}>}
 */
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
      FROM ${postgresSchema}data_point_groups_data_sources
      WHERE data_point_group_id=$1;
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
