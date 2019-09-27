import {query} from '../services/database/query';
import {dataPointsGroup as dataPointsGroupModel} from './data-points-group';
import {expand, flatten} from '../utils/helpers';

/**
 *
 * @typedef {{
 * id: number
 * title: string
 * shortDescription: string
 * longDescription: string
 * defaultSetting: string
 * warningMessage: string
 * requiredMessage: string
 * useCaseCategoryId: string
 * dataPointsGroup:  dataPointsGroupModel[]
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
    shortDescription: row.short_description,
    longDescription: row.long_description,
    defaultSetting: row.default_setting,
    warningMessage: row.warning_message,
    requiredMessage: row.required_message,
    useCaseCategoryId: row.use_case_category_id,
    dataPointsGroup: (row.data_points_group || []).map(dataPointsGroupModel),
  };
};

export async function get(id) {
  const result = await query(
    `
    SELECT u.*,
    (
      SELECT json_agg(dpg.*)
      FROM dashboard.data_points_group dpg
      JOIN dashboard.use_case_data_points_group udp ON dpg.id=udp.data_points_group_id
      where u.id=udp.use_case_id
    ) as data_points_group
    FROM use_case u
    WHERE id=$1
    `,
    [id],
  );
  return useCase(result.rows[0]);
}

export async function getAllByCategory(useCaseCategoryId) {
  const result = await query(
    `
    SELECT u.*,
    (
      SELECT json_agg(dpg.*)
      FROM dashboard.data_points_group dpg
      JOIN dashboard.use_case_data_points_group udp ON dpg.id=udp.data_points_group_id
      where u.id=udp.use_case_id
    ) as data_points_group
    FROM dashboard.use_case u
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
  defaultSetting,
  warningMessage,
  requiredMessage,
  useCaseCategoryId,
  dataPointsGroup,
}) {
  const result = await query(
    `INSERT INTO dashboard.use_case
    (title, short_description, long_description, default_setting, warning_message, required_message, use_case_category_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *
    `,
    [
      title,
      shortDescription,
      longDescription,
      defaultSetting,
      warningMessage,
      requiredMessage,
      useCaseCategoryId,
    ],
  );
  const useCaseRow = useCase(result.rows[0]);
  if (dataPointsGroup.length) {
    const dataPointsGroupRows = dataPointsGroup.map(dpg => [
      Number(useCaseRow.id),
      Number(dpg.id),
    ]);
    await query(
      `
       INSERT INTO dashboard.use_case_data_points_group
        (use_case_id, data_points_group_id)
        VALUES ${expand(dataPointsGroupRows)}
       `,
      flatten(dataPointsGroupRows),
    );
  }
  const resp = await query(
    `
      SELECT u.*,
      (
        SELECT json_agg(dpg.*)
        FROM dashboard.data_points_group dpg
        JOIN dashboard.use_case_data_points_group udp ON dpg.id=udp.data_points_group_id
        where u.id=udp.use_case_id
      ) as data_points_group
      FROM use_case u
      WHERE id=$1
    `,
    [useCaseRow.id],
  );
  return useCase(resp.rows[0]);
}

export async function edit({
  id,
  title,
  shortDescription,
  longDescription,
  defaultSetting,
  warningMessage,
  requiredMessage,
  dataPointsGroup,
}) {
  await query(
    `
    UPDATE dashboard.use_case
    SET title=$2, short_description=$3, long_description=$4, default_setting=$5, warning_message=$6, required_message=$7
    WHERE id=$1
    `,
    [
      id,
      title,
      shortDescription,
      longDescription,
      defaultSetting,
      warningMessage,
      requiredMessage,
    ],
  );

  await query(
    `
    DELETE
    FROM dashboard.use_case_data_points_group
    WHERE use_case_id=$1
   `,
    [id],
  );

<<<<<<< HEAD
  if (dataPointsGroup.length) {
    const dataPointsGroupRows = dataPointsGroup.map(dpg => [id, dpg.id]);
    await query(
      `
       INSERT INTO use_case_data_points_group
        (use_case_id, data_points_group_id)
        VALUES ${expand(dataPointsGroupRows)}
       `,
      flatten(dataPointsGroupRows),
    );
  }
=======
  const dataPointsGroupRows = dataPointsGroup.map(dpg => [id, dpg.id]);
  await query(
    `
     INSERT INTO dashboard.use_case_data_points_group
      (use_case_id, data_points_group_id)
      VALUES ${expand(dataPointsGroupRows)}
     `,
    flatten(dataPointsGroupRows),
  );
>>>>>>> [dashboard-server+server] feat: use a different schema for server
  const result = await query(
    `
    SELECT u.*,
    (
      SELECT json_agg(dpg.*)
      FROM dashboard.data_points_group dpg
      JOIN dashboard.use_case_data_points_group udp ON dpg.id=udp.data_points_group_id
      where u.id=udp.use_case_id
    ) as data_points_group
    FROM use_case u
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
    FROM dashboard.use_case
    WHERE id=$1
   `,
    [id],
  );
  return {id};
}
