import TOPICS from '../topics';

/**
 * @typedef {{ userId: string, useCaseIds: string[] }} OptOutBody
 *
 * @param {{ userId: string, useCaseIds: string[] }} param0
 *
 * @returns {{ topic: TOPICS.OPT_OUT_FROM_USECASES, body: OptOutBody}}
 */
export function newOptOutFromUseCases({userId, useCaseIds}) {
  return {
    topic: TOPICS.OPT_OUT_FROM_USECASES,
    body: {
      userId,
      useCaseIds,
    },
  };
}

/**
 * @typedef {{ userId: string, useCaseIds: string[] }} OptOutOKBody
 *
 * @param {{ userId: string, useCaseIds: string[] }} param0
 *
 * @returns {{ topic: TOPICS.COSMOS.OPT_OUT_FROM_USECASES_OK, body: OptOutOKBody}}
 */
export function newOptOutFromUseCasesOK({userId, useCaseIds}) {
  return {
    topic: TOPICS.COSMOS.OPT_OUT_FROM_USECASES_OK,
    body: {
      userId,
      useCaseIds,
    },
  };
}
