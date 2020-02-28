import {getDataPointGroups} from '../models/data-point-group';
import {getUseCasesForDataPointGroupIds} from '../models/use-case';

async function getCcpaMatrix(
  companyId = '00000000-0000-0000-0000-000000000000',
) {
  const dpgs = await getDataPointGroups({companyId});

  const byPlanId = await dpgs.reduce(async (prevPromise, dpg) => {
    const accum = await prevPromise;

    const {ccpaPiTag, id} = dpg;
    const entry = accum[ccpaPiTag];

    const useCases = await getUseCasesForDataPointGroupIds({
      companyId,
      dataPointGroupIds: [id],
    });

    if (!entry) {
      return {
        ...accum,
        [ccpaPiTag]: {
          dataSources: dpg.dataSources,
          businessCategories: dpg.businessCategories,
          useCases,
        },
      };
    }

    return {
      ...accum,
      [ccpaPiTag]: {
        dataSources: entry.dataSources.concat(dpg.dataSources),
        useCases: entry.useCases.concat(useCases),
        businessCategories: entry.useCases.concat(dpg.businessCategories),
      },
    };
  }, Promise.resolve({}));

  return byPlanId;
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
