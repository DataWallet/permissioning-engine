import Ajv from 'ajv';
import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import TOPICS from '../topics';

const {NEW_REQUEST, UPDATE_REQUEST_STATUS} = TOPICS;

const newRequestSchema = {
  type: 'object',
  properties: {
    action: {type: 'string'},
    companyId: {type: 'string'},
    payload: {
      type: 'object',
      properties: {
        dataPointGroupIds: {
          type: 'array',
          items: {type: 'string'},
          minItems: 1,
        },
        lookupData: {type: 'object'},
        required: ['dataPointGroupIds'],
      },
    },
    requestId: {type: 'string'},
    type: {
      type: 'string',
      enum: ['delete', 'download', 'lookup'],
    },
    userId: {type: 'string'},
  },
  required: ['action', 'companyId', 'payload', 'requestId', 'type', 'userId'],
};

export const NewRequest = {
  /**
   * @typedef {import('@datawallet/constants/cosmos').Action} Action
   * @typedef {{ userId: string, requestId: string, companyId: string, type: Action, payload: {[x: string]: any}}} NewRequest
   *
   * @param { NewRequest & {correlationId: string} } param0
   *
   * @returns {{ topic: string, body: NewRequest, correlationId: string}}
   */
  serialize: ({type, userId, companyId, requestId, payload, correlationId}) => {
    if (!Object.values(ACTIONS).includes(type)) {
      throw new Error(`Invalid action ${type} for request ${requestId}`);
    }
    return {
      topic: NEW_REQUEST,
      correlationId,
      body: {
        requestId,
        userId,
        companyId,
        type,
        payload,
      },
    };
  },

  parse: ({
    correlationId,
    body: {
      action,
      companyId,
      payload: {dataPointGroupIds, lookupData},
      requestId,
      type,
      userId,
    },
  }) => {
    return {
      action,
      companyId,
      correlationId,
      dataPointGroupIds,
      lookupData,
      requestId,
      type,
      userId,
    };
  },

  validate: ({body}) => {
    const ajv = new Ajv();
    const valid = ajv.validate(newRequestSchema, body);
    if (!valid) {
      const {errors} = ajv;
      const toString = ajv.errorsText.bind(ajv);
      return {
        errors,
        hasErrors: true,
        toString,
      };
    }
    return {errors: [], hasErrors: false};
  },

  schema: newRequestSchema,
};

/**
 * @typedef {import('@datawallet/constants/cosmos').Status} Status
 * @typedef {{ requestId: string, companyId: string, userId: string, status: Status, downloadURL?: string, error?: string}} UpdateRequestStatus
 *
 * @param { UpdateRequestStatus & {correlationId: string} } param0
 *
 * @returns {{ topic: string, body: UpdateRequestStatus, correlationId: string}}
 */
export function updateRequestStatus({
  correlationId,
  requestId,
  companyId,
  userId,
  status,
  downloadURL,
  error,
}) {
  if (!Object.values(STATUSES).includes(status)) {
    throw new Error(`Invalid status ${status} for request ${requestId}`);
  }

  return {
    topic: UPDATE_REQUEST_STATUS,
    correlationId,
    body: {
      requestId,
      companyId,
      userId,
      status,
      error,
      downloadURL,
    },
  };
}
