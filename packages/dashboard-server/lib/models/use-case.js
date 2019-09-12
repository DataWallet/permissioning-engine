import {query} from '../services/database/query';
import {dataPointsGroup as dataPointsGroupModel} from './data-points-group';

/**
 *
 * @typedef {{
 * id: serial
 * title: string
 * shortDescription
 * longDescription
 * defaultSetting
 * warningMessage
 * requiredMessage
 * useCaseCategoryId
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
    requiredMessage: row.required_messsage,
    useCaseCategoryId: row.use_case_category_id,
    dataPointsGroup: (row.data_points_group || []).map(dataPointsGroupModel),
  };
};

export async function get(id) {
  const result = await query(
    `select u.*, (select json_agg(groups) from ( select * from data_points_group where use_case_id=u.id) groups) as data_points_group
	from use_case as u WHERE id=$1`,
    [id],
  );
  return useCase(result.rows[0]);
}

export async function getAllByCategory(useCaseCategoryId) {
  const result = await query(
    `select u.*, (select json_agg(groups) from ( select * from data_points_group where use_case_id=u.id) groups) as data_points_group
	from use_case as u WHERE use_case_category_id=$1`,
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
  // todo:
  // create use case
  // check if data points exist if not create the ones that doesnt exist
  // edit datapoints to reference the create use case
  const result = await query(
    `INSERT INTO use_case
    (title, short_description, long_description, default_setting, warning_message, required_messsage, use_case_category_id)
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
  dataPointsGroup.map(async dp => {
    const {id} = dp;
    if (id) {
      await query(
        `UPDATE data_points_group
                  SET use_case_id=$1
                  WHERE id=$2`,
        [useCaseRow.id, id],
      );
    }
  });
  const dataPointsResult = await query(
    `SELECT * FROM data_points_group WHERE use_case_id=$1`,
    [useCaseRow.id],
  );

  return {
    ...useCaseRow,
    dataPointsGroup: dataPointsResult.rows.map(dataPointsGroupModel),
  };
}

export async function edit() {
  return {};
}
