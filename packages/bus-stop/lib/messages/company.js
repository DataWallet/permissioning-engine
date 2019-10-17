import TOPICS from '../topics';

const {NEW_COMPANY} = TOPICS;
/**
 * @typedef {{ id: string, cosmosRestUrl: string }} NewCompany
 *
 * @param { NewCompany & {correlationId: string} } param0
 *
 * @returns {{topic: string, body: NewCompany, correlationId: string}}
 */
// eslint-disable-next-line
export function newCompany({id, cosmosRestUrl, correlationId}) {
  if (!id || !cosmosRestUrl) {
    throw new Error(
      'Invalid newCompany parameters, need an id and a cosmosRestUrl',
    );
  }
  return {
    topic: NEW_COMPANY,
    correlationId,
    body: {
      id,
      cosmosRestUrl,
    },
  };
}
