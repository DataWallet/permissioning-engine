import TOPICS from '../topics';

/**
 * @typedef {{userId: string, companyId: string, useCaseId: string, optIn: boolean}} ChangeBody
 *
 * @param {{ChangeBody & correlationId: string}} param0
 *
 * @returns {{topic: TOPICS.USER_CHOICE_CHANGE, body: OptOutBody, correlationId: string}}
 */
// eslint-disable-next-line import/prefer-default-export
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
