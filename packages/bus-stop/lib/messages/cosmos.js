import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import TOPICS from '../topics';
import {NewRequest} from './request';
import validatorFactory from './utils/validator-factory';

/**
 * @typedef {{
 *  userId: string,
 *  companyId: string,
 *  useCaseId: string,
 *  useCaseName: string,
 *  optIn: bool,
 *  txDetails: {[x: string]: any}
 * }} NewChoiceChange
 *
 * @param { NewChoiceChange & {correlationId: string} } param0
 *
 * @returns {{topic: string, body: NewChoiceChange, correlationId:string}}
 */
export function newCosmosUserChoiceChangeOK({
  userId,
  companyId,
  correlationId,
  useCaseId,
  useCaseName,
  optIn,
  txDetails,
}) {
  return {
    topic: TOPICS.COSMOS_USER_CHOICE_CHANGE_OK,
    correlationId,
    body: {
      userId,
      companyId,
      useCaseId,
      useCaseName,
      optIn,
      txDetails,
    },
  };
}

const {COSMOS_NEW_REQUEST_OK, COSMOS_UPDATE_REQUEST_STATUS_OK} = TOPICS;

const cosmosNewRequestOkSchema = {
  allOf: [
    NewRequest.schema,
    {
      type: 'object',
      properties: {
        txDetails: {type: 'object'},
      },
      required: ['txDetails'],
    },
  ],
};

export const CosmosNewRequestOk = {
  /**
   * @typedef {import('@datawallet/constants/cosmos').Action} Action
   * @typedef {{
   *  userId: string,
   *  requestId: string,
   *  companyId: string,
   *  type: Action,
   *  payload: {[x: string]: any},
   *  txDetails: {[x: string]: any}
   * }} NewRequest
   *
   * @param { NewRequest & {correlationId: string} } param0
   *
   * @returns {{ topic: string, body: NewRequest, correlationId:string}}
   */
  serialize: ({
    companyId,
    correlationId,
    payload,
    requestId,
    txDetails,
    type,
    userId,
  }) => {
    if (!Object.values(ACTIONS).includes(type)) {
      throw new Error(`Invalid action ${type} for request ${requestId}`);
    }
    return {
      topic: COSMOS_NEW_REQUEST_OK,
      correlationId,
      body: {
        companyId,
        payload,
        requestId,
        txDetails,
        type,
        userId,
      },
    };
  },

  parse: ({
    body: {companyId, payload, requestId, txDetails, type, userId},
    correlationId,
  }) => ({
    companyId,
    correlationId,
    payload,
    requestId,
    txDetails,
    type,
    userId,
  }),

  validate: validatorFactory(cosmosNewRequestOkSchema),

  schema: cosmosNewRequestOkSchema,
};

/**
 * @typedef {import('@datawallet/constants/cosmos').Status} Status
 * @typedef {{
 *  requestId: string,
 *  companyId: string,
 *  userId: string,
 *  status: Status,
 *  downloadURL?: string,
 *  txDetails: {[x: string]: any}
 * }} UpdateRequestStatus
 *
 * @param { UpdateRequestStatus & {correlationId: string} } param0
 *
 * @returns {{ topic: string, body: UpdateRequestStatus, correlationId: string}}
 */
export function newCosmosUpdateRequestStatusOK({
  requestId,
  userId,
  companyId,
  status,
  error,
  downloadURL,
  txDetails,
  correlationId,
}) {
  if (!Object.values(STATUSES).includes(status)) {
    throw new Error(`Invalid status ${status} for request ${requestId}`);
  }

  return {
    topic: COSMOS_UPDATE_REQUEST_STATUS_OK,
    correlationId,
    body: {
      requestId,
      companyId,
      userId,
      status,
      error,
      downloadURL,
      txDetails,
    },
  };
}
