import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {dataPointGroups as dataPointGroupsModel} from './data-point-groups';
import {expand, flatten} from '../utils/helpers';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: string
 * title: string
 * name: string
 * shortDescription: string
 * longDescription: string
 * optInByDefault: boolean
 * warningMessage: string
 * requiredMessage: string
 * useCaseCategoryId: string
 * dataPointGroups:  dataPointGroupsModel[]
 * }} UseCase
 *
 * @returns {UseCase}
 */
const useCase = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    title: row.title,
    name: row.title,
    shortDescription: row.short_description,
    longDescription: row.long_description,
    optInByDefault: row.opt_in_by_default,
    warningMessage: row.warning_message,
    requiredMessage: row.required_message,
    useCaseCategoryId: row.use_case_category_id,
    dataPointGroups: (row.data_point_groups || []).map(dataPointGroupsModel),
  };
};

export async function get(id) {
  const result = await query(
    `
    SELECT u.*,
    (
      SELECT json_agg(dpg.*)
      FROM ${postgresSchema}data_point_groups dpg
      JOIN ${postgresSchema}use_case_data_point_groups udp ON dpg.id=udp.data_point_groups_id
      where u.id=udp.use_case_id
    ) as data_point_groups
    FROM ${postgresSchema}use_case u
    WHERE id=$1
    `,
    [id],
  );
  return useCase(result.rows[0]);
}

export async function getAll({companyId}) {
  const result = await query(
    `
    SELECT u.*,
    (
      SELECT json_agg(dpg.*)
      FROM ${postgresSchema}data_point_groups dpg
      JOIN ${postgresSchema}use_case_data_point_groups udp
      ON dpg.id=udp.data_point_groups_id
      WHERE u.id=udp.use_case_id
    ) as data_point_groups
    FROM ${postgresSchema}use_case u
    WHERE company_id=$1
    `,
    [companyId],
  );

  return result.rows.map(useCase);
}

export async function getAllByCategory(useCaseCategoryId) {
  const result = await query(
    `
    SELECT u.*,
    (
      SELECT json_agg(dpg.*)
      FROM ${postgresSchema}data_point_groups dpg
      JOIN ${postgresSchema}use_case_data_point_groups udp ON dpg.id=udp.data_point_groups_id
      where u.id=udp.use_case_id
    ) as data_point_groups
    FROM ${postgresSchema}use_case u
    WHERE use_case_category_id=$1
    `,
    [useCaseCategoryId],
  );
  return result.rows.map(useCase);
}

export async function create({
  title,
  shortDescription,
  longDescription,
  optInByDefault,
  warningMessage,
  requiredMessage,
  useCaseCategoryId,
  dataPointGroups,
  companyId,
}) {
  return withTransaction(async transactionQuery => {
    const result = await transactionQuery(
      `
      INSERT INTO ${postgresSchema}use_case
      (title, short_description, long_description, opt_in_by_default, warning_message, required_message, use_case_category_id, company_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
      `,
      [
        title,
        shortDescription || null, // prevent saving empty string
        longDescription || null, // prevent saving empty string
        Boolean(optInByDefault),
        warningMessage || null, // prevent saving empty string
        requiredMessage || null, // prevent saving empty string
        useCaseCategoryId,
        companyId,
      ],
    );
    const useCaseRow = useCase(result.rows[0]);
    if (dataPointGroups.length) {
      const dataPointGroupsRows = dataPointGroups.map(dpg => [
        useCaseRow.id,
        dpg.id,
      ]);
      await transactionQuery(
        `
        INSERT INTO ${postgresSchema}use_case_data_point_groups
        (use_case_id, data_point_groups_id)
        VALUES ${expand(dataPointGroupsRows)}
       `,
        flatten(dataPointGroupsRows),
      );
    }
    const resp = await transactionQuery(
      `
      SELECT u.*,
      (
        SELECT json_agg(dpg.*)
        FROM ${postgresSchema}data_point_groups dpg
        JOIN ${postgresSchema}use_case_data_point_groups udp ON dpg.id=udp.data_point_groups_id
        where u.id=udp.use_case_id
      ) as data_point_groups
      FROM ${postgresSchema}use_case u
      WHERE id=$1
      `,
      [useCaseRow.id],
    );
    return useCase(resp.rows[0]);
  });
}

export async function edit({
  id,
  title,
  shortDescription,
  longDescription,
  optInByDefault,
  warningMessage,
  requiredMessage,
  dataPointGroups,
}) {
  await withTransaction(async transactionQuery => {
    await transactionQuery(
      `
    UPDATE ${postgresSchema}use_case
    SET title=$2, short_description=$3, long_description=$4, opt_in_by_default=$5, warning_message=$6, required_message=$7
    WHERE id=$1
    `,
      [
        id,
        title,
        shortDescription || null, // prevent saving empty string
        longDescription || null, // prevent saving empty string
        Boolean(optInByDefault),
        warningMessage || null, // prevent saving empty string
        requiredMessage || null, // prevent saving empty string
      ],
    );

    await transactionQuery(
      `
      DELETE
      FROM ${postgresSchema}use_case_data_point_groups
      WHERE use_case_id=$1
      `,
      [id],
    );

    if (dataPointGroups.length) {
      const dataPointGroupsRows = dataPointGroups.map(dpg => [id, dpg.id]);
      await transactionQuery(
        `
        INSERT INTO ${postgresSchema}use_case_data_point_groups
        (use_case_id, data_point_groups_id)
        VALUES ${expand(dataPointGroupsRows)}
       `,
        flatten(dataPointGroupsRows),
      );
    }
  });
  const result = await query(
    `
    SELECT u.*,
    (
      SELECT json_agg(dpg.*)
      FROM ${postgresSchema}data_point_groups dpg
      JOIN ${postgresSchema}use_case_data_point_groups udp ON dpg.id=udp.data_point_groups_id
      where u.id=udp.use_case_id
    ) as data_point_groups
    FROM ${postgresSchema}use_case u
    WHERE id=$1
    `,
    [id],
  );
  return useCase(result.rows[0]);
}

export async function deleteUseCase({id}) {
  await query(
    `
    DELETE
    FROM ${postgresSchema}use_case
    WHERE id=$1
   `,
    [id],
  );
  return {id};
}
