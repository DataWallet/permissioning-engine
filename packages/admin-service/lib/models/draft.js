import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';
import {expand, flatten} from '../utils/helpers';

/**
 *
 * @typedef {{
 * id: string
 * createdAt: Date
 * companyId: string
 * description: string
 * current: boolean
 * draftJson: {[x: string]: any}
 * draftDiff: {[x: string]: any}
 * restoredAt: Date
 * error: string
 * txDetails: {[x: string]: any}
 * userId: string
 * }} Draft
 * @returns {Draft}
 * */

const draft = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    description: row.description,
    createdAt: row.created_at,
    current: row.current,
    draftJson: row.draft_json,
    draftDiff: row.draft_diff,
    restoredAt: row.restored_at,
    error: row.error,
    txDetails: row.tx_details,
    companyId: row.company_id,
    userId: row.user_id,
  };
};

export async function getAll({companyId}) {
  const result = await query(
    `
      SELECT * FROM ${postgresSchema}draft WHERE company_id = $1
    `,
    [companyId],
  );
  return result.rows.map(draft);
}

export async function updateDraft({id, txDetails, restoredAt, error}) {
  await query(
    `
    UPDATE ${postgresSchema}draft
    SET tx_details=$1, restored_at=$2, error=$3
    WHERE id = $4
    `,
    [txDetails, restoredAt, error, id],
  );
}

export async function create({
  userId,
  companyId,
  draftJson,
  draftDiff,
  description,
}) {
  await query(
    `
    UPDATE ${postgresSchema}draft
    SET current=false
    WHERE current=true
    AND company_id = $1
    `,
    [companyId],
  );
  const result = await query(
    `
    INSERT INTO ${postgresSchema}draft
    (company_id, description, draft_json, draft_diff, user_id, current)
    VALUES ($1, $2, $3, $4, $5, true)
    RETURNING *
    `,
    [companyId, description, draftJson, draftDiff, userId],
  );

  return draft(result.rows[0]);
}

async function updateDataDisplayOrder({
  companyId,
  categories,
  dataPointGroups,
  dataSources,
}) {
  return withTransaction(async transactionQuery => {
    await transactionQuery(
      `
      UPDATE ${postgresSchema}data_display_orders
      SET
      use_case_categories = $2,
      data_point_groups = $3,
      data_sources = $4
      WHERE company_id = $1
      `,
      [
        companyId,
        categories.map(c => c.id),
        dataPointGroups.map(dpg => dpg.id),
        dataSources.map(ds => ds.id),
      ],
    );
  });
}

async function clean({companyId}, transactionQuery) {
  await transactionQuery(
    `
    DELETE FROM ${postgresSchema}use_case_categories WHERE company_id=$1;
    `,
    [companyId],
  );
  await transactionQuery(
    `
    DELETE FROM ${postgresSchema}use_case WHERE company_id=$1;
    `,
    [companyId],
  );
  await transactionQuery(
    `
    DELETE FROM ${postgresSchema}data_point_groups WHERE company_id=$1;
    `,
    [companyId],
  );
  await transactionQuery(
    `
    DELETE FROM ${postgresSchema}data_sources WHERE company_id=$1;
    `,
    [companyId],
  );
}

export async function restore({companyId, versionId}) {
  return withTransaction(async transactionQuery => {
    await clean({companyId}, transactionQuery);

    const targetVersionRaw = await query(
      `
        SELECT *
        FROM ${postgresSchema}draft
        WHERE id=$1
      `,
      [versionId],
    );
    const targetVersion = draft(targetVersionRaw.rows[0]);
    const {
      useCases,
      categories,
      dataSources,
      dataPointGroups,
    } = targetVersion.draftJson;

    const categoriesRows = categories.map(
      ({id, title, description, useCasesDisplayOrder}) => [
        id,
        title,
        description,
        useCasesDisplayOrder,
        companyId,
      ],
    );
    const dataPointGroupsRows = dataPointGroups.map(
      ({id, title, description, externalId, ccpaPITag}) => [
        id,
        title,
        description,
        externalId,
        ccpaPITag,
        companyId,
      ],
    );

    const dataSourcesRows = dataSources.map(({id, title, description}) => [
      id,
      title,
      description,
      companyId,
    ]);

    const useCasesRows = useCases.map(
      ({
        id,
        title,
        shortDescription,
        longDescription,
        optInByDefault,
        warningMessage,
        requiredMessage,
        useCaseCategoryId,
      }) => {
        return [
          id,
          title,
          shortDescription,
          longDescription,
          optInByDefault,
          warningMessage,
          requiredMessage,
          useCaseCategoryId,
          companyId,
        ];
      },
    );

    if (categoriesRows.length) {
      await transactionQuery(
        `
        INSERT INTO ${postgresSchema}use_case_categories
        (id, title, description, use_cases_display_order, company_id)
        VALUES ${expand(categoriesRows)}
       `,
        flatten(categoriesRows),
      );
    }

    if (dataSourcesRows.length) {
      await transactionQuery(
        `
        INSERT INTO ${postgresSchema}data_sources
        (id, title, description, company_id)
        VALUES ${expand(dataSourcesRows)}
       `,
        flatten(dataSourcesRows),
      );
    }

    if (dataPointGroupsRows.length) {
      await transactionQuery(
        `
        INSERT INTO ${postgresSchema}data_point_groups
        (id, title, description, external_id, ccpa_pi_tag, company_id)
        VALUES ${expand(dataPointGroupsRows)}
       `,
        flatten(dataPointGroupsRows),
      );

      const joinedRows = [];
      dataPointGroups
        .filter(x => x.dataSources && x.dataSources.length)
        .forEach(({id, dataSources: dss}) => {
          dss.forEach(ds => {
            joinedRows.push([id, ds.id]);
          });
        });
      if (joinedRows.length) {
        await transactionQuery(
          `
          INSERT INTO ${postgresSchema}data_point_groups_data_sources
          (data_point_group_id, data_source_id)
          VALUES ${expand(joinedRows)}
        `,
          flatten(joinedRows),
        );
      }
    }

    if (useCasesRows.length) {
      await transactionQuery(
        `
      INSERT INTO ${postgresSchema}use_case
      (
      id,
      title,
      short_description,
      long_description,
      opt_in_by_default,
      warning_message,
      required_message,
      use_case_category_id,
      company_id
      )
      VALUES ${expand(useCasesRows)}
      `,
        flatten(useCasesRows),
      );

      const joinedRows = [];
      useCases
        .filter(x => x.dataPointGroups && x.dataPointGroups.length)
        .forEach(({id, dataPointGroups: dpgs}) => {
          dpgs.forEach(dpg => {
            joinedRows.push([id, dpg.id]);
          });
        });
      if (joinedRows.length) {
        await transactionQuery(
          `
      INSERT INTO ${postgresSchema}use_case_data_point_groups
      (use_case_id, data_point_groups_id)
      VALUES ${expand(joinedRows)}
      `,
          flatten(joinedRows),
        );
      }
    }

    await updateDataDisplayOrder({
      companyId,
      categories,
      dataPointGroups,
      dataSources,
    });

    await transactionQuery(
      `
      UPDATE  ${postgresSchema}draft
      SET current=false
      WHERE current=true
      AND company_id = $1
      `,
      [companyId],
    );
    const currentVersion = await transactionQuery(
      `
      UPDATE  ${postgresSchema}draft
      SET current=true
      WHERE id=$1
      RETURNING *
      `,
      [versionId],
    );
    return draft(currentVersion.rows[0]);
  });
}
