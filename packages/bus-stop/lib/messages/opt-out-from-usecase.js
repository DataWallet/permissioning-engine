import TOPICS from '../topics';

/**
 * @typedef {{ userId: string, useCaseIds: string[] }} Body
 *
 * @param {{ userId: string, useCaseIds: string[] }} param0
 *
 * @returns {{ topic: OPT_OUT_FROM_USECASES, body: Body}}
 */
export default function newOptOutFromUseCases({userId, useCaseIds}) {
  return {
    topic: TOPICS.OPT_OUT_FROM_USECASES,
    body: {
      userId,
      useCaseIds,
    },
  };
}
