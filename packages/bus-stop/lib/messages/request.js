import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import schemaConfig from './utils/schema-config';
import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';

const {NEW_REQUEST, UPDATE_REQUEST_STATUS} = TOPICS;

const newRequestSchema = {
  type: 'object',
  properties: {
    companyId: {type: 'string'},
    payload: {
      type: 'object',
      properties: {
        dataPointGroupIds: {
          type: 'array',
          items: {type: 'string'},
          minItems: 1,
        },
        lookupData: {type: ['object', 'null']},
        email: {type: ['string', 'null']},
      },
      required: ['dataPointGroupIds'],
    },
    requestId: {type: 'string'},
    type: {
      type: 'string',
      enum: [
        ACTIONS.DELETE,
        ACTIONS.DOWNLOAD,
        ACTIONS.LOOKUP,
        ACTIONS.DO_NOT_SELL,
      ],
    },
    userId: {type: 'string'},
  },
  required: ['companyId', 'payload', 'requestId', 'type', 'userId'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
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
  serialize: ({companyId, correlationId, payload, requestId, type, userId}) => {
    if (!Object.values(ACTIONS).includes(type)) {
      throw new Error(`Invalid action ${type} for request ${requestId}`);
    }
    return {
      topic: NEW_REQUEST,
      correlationId,
      body: {
        companyId,
        payload,
        requestId,
        type,
        userId,
      },
    };
  },

  parse: ({
    correlationId,
    body: {
      companyId,
      payload: {dataPointGroupIds, lookupData, email},
      requestId,
      type,
      userId,
    },
  }) => {
    return {
      companyId,
      correlationId,
      dataPointGroupIds,
      lookupData,
      email,
      requestId,
      type,
      userId,
    };
  },

  validate: validatorFactory(newRequestSchema),

  schema: newRequestSchema,
};

const updateRequestStatusSchema = {
  type: 'object',
  properties: {
    companyId: {type: 'string'},
    downloadURL: {type: ['string', 'null']},
    error: {type: ['string', 'null']},
    requestId: {type: 'string'},
    status: {
      type: 'string',
      enum: [
        'data-found',
        'deleted',
        'download-ready',
        'error',
        'no-data-found',
        'pending',
        'acknowledged',
      ],
    },
    userId: {type: 'string'},
  },
  required: ['companyId', 'requestId', 'status', 'userId'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

export const UpdateRequestStatus = {
  /**
   * @typedef {import('@datawallet/constants/cosmos').Status} Status
   * @typedef {{ requestId: string, companyId: string, userId: string, status: Status, downloadURL?: string, error?: string}} UpdateRequestStatus
   *
   * @param { UpdateRequestStatus & {correlationId: string} } param0
   *
   * @returns {{ topic: string, body: UpdateRequestStatus, correlationId: string}}
   */
  serialize: ({
    correlationId,
    requestId,
    companyId,
    userId,
    status,
    downloadURL,
    error,
  }) => {
    if (!Object.values(STATUSES).includes(status)) {
      throw new Error(`Invalid status ${status} for request ${requestId}`);
    }

    return {
      topic: UPDATE_REQUEST_STATUS,
      correlationId,
      body: {
        companyId,
        downloadURL,
        error,
        requestId,
        status,
        userId,
      },
    };
  },

  parse: ({
    body: {companyId, downloadURL, error, requestId, status, userId},
    correlationId,
  }) => ({
    companyId,
    correlationId,
    downloadURL,
    error,
    requestId,
    status,
    userId,
  }),

  validate: validatorFactory(updateRequestStatusSchema),

  schema: updateRequestStatusSchema,
};
