import uniq from 'lodash/uniq';
import {getDataPointGroups} from '../models/data-point-group';
import {getUseCasesForDataPointGroupIds} from '../models/use-case';

async function getCcpaMatrix(companyId) {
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
    const useCaseNames = uniq(useCases.map(({name}) => name));
    const buyers = uniq(
      dpg.businessCategories
        .filter(({usages: [purpose]}) => purpose === 'buyers')
        .map(({name}) => name)
        .filter(Boolean),
    );
    const shares = uniq(
      dpg.businessCategories
        .filter(({usages: [purpose]}) => purpose === 'shares')
        .map(({name}) => name)
        .filter(Boolean),
    );

    if (!entry) {
      return {
        ...accum,
        [ccpaPiTag]: {
          sources,
          categories: {
            buyers,
            shares,
          },
          useCases: useCaseNames,
        },
      };
    }

    return {
      ...accum,
      [ccpaPiTag]: {
        sources: uniq(entry.sources.concat(sources)),
        categories: {
          buyers: uniq(entry.categories.buyers.concat(buyers)),
          shares: uniq(entry.categories.shares.concat(shares)),
        },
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
