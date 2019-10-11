import TOPICS from '../topics';

/**
 * @typedef {{ userId: string, useCaseIds: string[] }} Body
 *
 * @param {{ userId: string, useCaseIds: string[] }} param0
 *
 * @returns {{ topic: COSMOS_OPT_OUT_FROM_USECASES, body: Body}}
 */
export default function newCosmosOptOutFromUseCases({userId, useCaseIds}) {
  return {
    topic: TOPICS.COSMOS_OPT_OUT_FROM_USECASES,
    body: {
      userId,
      useCaseIds,
    },
  };
}
