import TOPICS from '../topics';

const {NEW_COMPANY} = TOPICS;
/**
 * @typedef {import('@datawallet/constants/cosmos').Action} Action
 * @typedef {{ id: string, cosmosRestUrl: string }} NewCompany
 *
 * @param { NewCompany } param0
 *
 * @returns {{ topic: string, body: NewCompany}}
 */
// eslint-disable-next-line
export function newCompany({id, cosmosRestUrl}) {
  if (!id || !cosmosRestUrl) {
    throw new Error(
      'Invalid newCompany parameters, need an id and a cosmosRestUrl',
    );
  }
  return {
    topic: NEW_COMPANY,
    body: {
      id,
      cosmosRestUrl,
    },
  };
}
