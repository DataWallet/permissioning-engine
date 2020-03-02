import uniq from 'lodash/uniq';
import {getDataPointGroups} from '../models/data-point-group';
import {getUseCasesForDataPointGroupIds} from '../models/use-case';

async function getCcpaMatrix(
  companyId = '00000000-0000-0000-0000-000000000000',
) {
  const dpgs = await getDataPointGroups({companyId});

  const byPlanId = await dpgs.reduce(async (prevPromise, dpg) => {
    const accum = await prevPromise;

    const {ccpaPiTag, publicId} = dpg;
    const entry = accum[ccpaPiTag];

    const useCases = await getUseCasesForDataPointGroupIds({
      companyId,
      dataPointGroupIds: [publicId],
    });

    const sources = uniq(dpg.dataSources.map(({name}) => name));
    const categories = uniq(
      dpg.businessCategories.map(({name}) => name).filter(Boolean),
    );
    const useCaseNames = uniq(useCases.map(({name}) => name));

    if (!entry) {
      return {
        ...accum,
        [ccpaPiTag]: {
          sources,
          categories,
          useCases: useCaseNames,
        },
      };
    }

    return {
      ...accum,
      [ccpaPiTag]: {
        sources: uniq(entry.sources.concat(sources)),
        categories: uniq(entry.categories.concat(categories)),
        useCases: uniq(entry.useCases.concat(useCaseNames)),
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
