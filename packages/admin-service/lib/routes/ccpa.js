import {Router} from 'express';
import {query} from '@datawallet/common/node/postgres/query';
import jwtAuthenticate from '../utils/jwt-authenticate';

async function getCcpaMatrix(companyId) {
  const result = await query(
    `
    SELECT
      dpg.ccpa_pi_tag,
      array_agg(distinct ds.title) as data_sources,
      array_agg(distinct uc.title) as use_cases,
      array_remove(
        array_agg(
          distinct case when bc_dpg.business_category_type = 'shares' then bc.title else null end
        ),
        null
      ) as shares,
      array_remove(
        array_agg(
          distinct case when bc_dpg.business_category_type = 'buyers' then bc.title else null end
        ),
        null
      ) as buyers
    FROM admin_service.data_point_groups dpg
    JOIN admin_service.data_point_groups_data_sources dpg_ds
      ON dpg.id = dpg_ds.data_point_group_id
      AND dpg.company_id = $1
    JOIN admin_service.data_sources ds
      ON ds.id = dpg_ds.data_source_id
    JOIN admin_service.use_case_data_point_groups dpg_uc
      ON dpg.id = dpg_uc.data_point_groups_id
    JOIN admin_service.use_case uc
      ON uc.id = dpg_uc.use_case_id
    LEFT JOIN admin_service.data_point_groups_business_categories bc_dpg
      ON dpg.id = bc_dpg.data_point_group_id
    LEFT JOIN admin_service.business_categories bc
      ON bc.id = bc_dpg.business_category_id
    GROUP BY dpg.ccpa_pi_tag

`,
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
const router = Router();

router.use(jwtAuthenticate).get('/matrix', async (req, res) => {
  const {
    user: {companyId},
  } = req;

  const matrix = await getCcpaMatrix(companyId);
  return res.json(matrix);
});

export default router;
