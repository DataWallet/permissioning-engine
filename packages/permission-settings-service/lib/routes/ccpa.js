import {query} from '@datawallet/common/node/postgres/query';

async function getCcpaMatrix(companyId) {
  const result = await query(
    `
  SELECT dpg.ccpa_pi_tag,
    array_agg(distinct ds.name) as sources,
    array_agg(distinct uc.name) as use_cases,
    array_remove(
      array_agg(
        distinct case when bc_dpg.business_category_type = 'shares' then bc.name else null end
      ),
      null
    ) as shares,
    array_remove(
      array_agg(
        distinct case when bc_dpg.business_category_type = 'buyers' then bc.name else null end
      ),
      null
    ) as buyers
  FROM permission_settings.data_point_groups dpg
  JOIN permission_settings.data_point_groups_data_sources dpg_ds
    ON dpg.id = dpg_ds.data_point_group_id
  JOIN permission_settings.data_sources ds
    ON ds.id = dpg_ds.data_source_id
  JOIN permission_settings.data_point_groups_use_cases dpg_uc
    ON dpg.id = dpg_uc.data_point_group_id
  JOIN permission_settings.use_cases uc
    ON uc.id = dpg_uc.use_case_id
  LEFT JOIN permission_settings.business_categories_data_point_groups bc_dpg
    ON dpg.id = bc_dpg.data_point_group_id
  LEFT JOIN permission_settings.business_categories bc
    ON bc.id = bc_dpg.business_category_id
  WHERE dpg.version_id = (
    SELECT versions.id
    FROM permission_settings.versions
    WHERE versions.company_id = $1
    ORDER BY created_at DESC
    LIMIT 1
  )
  GROUP BY dpg.ccpa_pi_tag`,
    [companyId],
  );

  const matrix = result.rows.map(row => ({
    ...row,
    useCases: row.use_cases,
    ccpaPiTag: row.ccpa_pi_tag,
  }));

  return matrix;
}

// eslint-disable-next-line import/prefer-default-export
export const routes = {
  'GET /matrix': async (req, res) => {
    const {
      user: {companyId},
    } = req;

    const matrix = await getCcpaMatrix(companyId);
    return res.json(matrix);
  },
};
