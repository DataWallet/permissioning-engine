import {query} from '../services/database/query';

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
    requiredMessage: row.required_message,
    useCaseCategoryId: row.use_case_category_id,
  };
};

export async function getAllByCategory(useCaseCategoryId) {
  const result = await query(
    `SELECT * FROM use_case WHERE use_case_category_id=$1`,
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
}) {
  const result = query(
    `INSERT INTO use_case_categories (title, shortDescription, longDescription, defaultSetting, warningMessage, requiredMessage, useCaseCategoryId) VALUES ($1, $2)`,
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
  return result;
}
