import TOPICS from '../topics';

/**
 * @typedef {{ userId: string, useCaseIds: string[] }} OptOutBody
 *
 * @param {{ userId: string, useCaseIds: string[], correlationId: string }} param0
 *
 * @returns {{ topic: TOPICS.OPT_OUT_FROM_USECASES, body: OptOutBody, correlationId: string}}
 */
export function newUserChoiceChange({
  userId,
  companyId,
  useCaseId,
  correlationId,
  optIn,
}) {
  return {
    topic: TOPICS.USER_CHOICE_CHANGE,
    correlationId,
    body: {
      userId,
      companyId,
      useCaseId,
      optIn,
    },
  };
}

export function newOptInToUseCases() {}
