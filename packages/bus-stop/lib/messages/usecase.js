import TOPICS from '../topics';

/**
 * @typedef {{ userId: string, useCaseIds: string[] }} OptOutBody
 *
 * @param {{ userId: string, useCaseIds: string[], correlationId: string }} param0
 *
 * @returns {{ topic: TOPICS.OPT_OUT_FROM_USECASES, body: OptOutBody, correlationId: string}}
 */
export function newOptOutFromUseCases({userId, useCaseIds, correlationId}) {
  return {
    topic: TOPICS.OPT_OUT_FROM_USECASES,
    correlationId,
    body: {
      userId,
      useCaseIds,
    },
  };
}

export function newOptInToUseCases() {}
