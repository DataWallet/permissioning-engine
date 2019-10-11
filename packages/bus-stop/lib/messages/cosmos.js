import TOPICS from '../topics';

/**
 * @typedef {{ useCaseIds: string[], transactionHash: string }} Body
 *
 * @param {{ useCaseIds: string[], transactionHash: string }} param0
 *
 * @returns {{ topic: COSMOS_OPT_OUT_FROM_USECASES_OK, body: Body}}
 */
export function newCosmosOptOutFromUseCasesOk({useCaseIds, transactionHash}) {
  return {
    topic: TOPICS.COSMOS_OPT_OUT_FROM_USECASES_OK,
    body: {
      useCaseIds,
      transactionHash,
    },
  };
}

export function newCosmosOptInToUseCasesOk() {}
