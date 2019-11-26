import * as R from 'ramda';
import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import TOPICS from '../topics';
import {NewRequest, UpdateRequestStatus} from './request';
import {UserChoiceChange} from './user-choice-change';
import validatorFactory from './utils/validator-factory';
import {GrantDraftDeployToUser, RevokeDraftDeployFromUser} from './roles';

const cosmosOkSchema = {
  type: 'object',
  properties: {
    txDetails: {type: 'object'},
  },
  required: ['txDetails'],
};

const cosmosUserChoiceChangeOkSchema = {
  allOf: [
    R.dissoc('additionalProperties', UserChoiceChange.schema),
    cosmosOkSchema,
    {
      type: 'object',
      properties: {
        useCaseName: {type: 'string'},
      },
      required: ['useCaseName'],
    },
  ],
};

export const CosmosUserChoiceChangeOk = {
  /**
   * @typedef {{
   *  userId: string,
   *  companyId: string,
   *  useCaseId: string,
   *  useCaseName: string,
   *  optIn: bool,
   *  txDetails: {[x: string]: any},
   *  email: string,
   * }} NewChoiceChange
   *
   * @param { NewChoiceChange & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: NewChoiceChange, correlationId:string}}
   */
  serialize: ({
    companyId,
    correlationId,
    optIn,
    txDetails,
    useCaseId,
    useCaseName,
    userId,
    email,
  }) => {
    return {
      topic: TOPICS.COSMOS_USER_CHOICE_CHANGE_OK,
      correlationId,
      body: {
        companyId,
        optIn,
        txDetails,
        useCaseId,
        useCaseName,
        userId,
        email,
      },
    };
  },
  parse: ({
    correlationId,
    body: {companyId, optIn, txDetails, useCaseId, useCaseName, userId, email},
  }) => ({
    companyId,
    correlationId,
    optIn,
    txDetails,
    useCaseId,
    useCaseName,
    userId,
    email,
  }),
  schema: cosmosUserChoiceChangeOkSchema,
  validate: validatorFactory(cosmosUserChoiceChangeOkSchema),
};

const {COSMOS_NEW_REQUEST_OK, COSMOS_UPDATE_REQUEST_STATUS_OK} = TOPICS;

const cosmosNewRequestOkSchema = {
  allOf: [R.dissoc('additionalProperties', NewRequest.schema), cosmosOkSchema],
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

const cosmosUpdateRequestStatusOkSchema = {
  allOf: [
    R.dissoc('additionalProperties', UpdateRequestStatus.schema),
    cosmosOkSchema,
  ],
};

export const CosmosUpdateRequestStatusOK = {
  /**
   * @typedef {import('@datawallet/constants/cosmos').Status} Status
   * @typedef {{
   *  companyId: string,
   *  downloadURL?: string,
   *  requestId: string,
   *  status: Status,
   *  error: string,
   *  txDetails: {[x: string]: any}
   *  userId: string,
   * }} UpdateRequestStatus
   *
   * @param { UpdateRequestStatus & {correlationId: string} } param0
   *
   * @returns {{ topic: string, body: UpdateRequestStatus, correlationId: string}}
   */
  serialize: ({
    companyId,
    correlationId,
    downloadURL,
    error,
    requestId,
    status,
    txDetails,
    userId,
  }) => {
    if (!Object.values(STATUSES).includes(status)) {
      throw new Error(`Invalid status ${status} for request ${requestId}`);
    }

    return {
      topic: COSMOS_UPDATE_REQUEST_STATUS_OK,
      correlationId,
      body: {
        companyId,
        downloadURL,
        error,
        requestId,
        status,
        txDetails,
        userId,
      },
    };
  },

  parse: ({
    correlationId,
    body: {companyId, downloadURL, error, requestId, status, txDetails, userId},
  }) => ({
    correlationId,
    companyId,
    downloadURL,
    error,
    requestId,
    status,
    txDetails,
    userId,
  }),

  schema: cosmosUpdateRequestStatusOkSchema,
  validate: validatorFactory(cosmosUpdateRequestStatusOkSchema),
};

const {
  COSMOS_GRANT_DRAFT_DEPLOY_TO_USER_OK,
  COSMOS_REVOKE_DRAFT_DEPLOY_FROM_USER_OK,
} = TOPICS;

const cosmosGrantDraftDeployToUserOkSchema = {
  allOf: [
    R.dissoc('additionalProperties', GrantDraftDeployToUser.schema),
    cosmosOkSchema,
  ],
};

export const CosmosGrantDraftDeployToUserOk = {
  /**
   * @typedef {{
   *  userId: string,
   *  companyId: string,
   *  txDetails: {[x: string]: any}
   * }} GrantDraftDeployToUser
   *
   * @param { GrantDraftDeployToUser & {correlationId: string} } param0
   *
   * @returns {{ topic: string, body: GrantDraftDeployToUser, correlationId:string}}
   */
  serialize: ({companyId, correlationId, txDetails, userId}) => {
    return {
      topic: COSMOS_GRANT_DRAFT_DEPLOY_TO_USER_OK,
      correlationId,
      body: {
        companyId,
        txDetails,
        userId,
      },
    };
  },

  parse: ({body: {companyId, txDetails, userId}, correlationId}) => ({
    companyId,
    correlationId,
    txDetails,
    userId,
  }),

  validate: validatorFactory(cosmosGrantDraftDeployToUserOkSchema),

  schema: cosmosGrantDraftDeployToUserOkSchema,
};

const cosmosRevokeDraftDeployFromUserOkSchema = {
  allOf: [
    R.dissoc('additionalProperties', RevokeDraftDeployFromUser.schema),
    cosmosOkSchema,
  ],
};

export const CosmosRevokeDraftDeployFromUserOk = {
  /**
   * @typedef {{
   *  userId: string,
   *  companyId: string,
   *  txDetails: {[x: string]: any}
   * }} RevokeDraftDeployFromUser
   *
   * @param { RevokeDraftDeployFromUser & {correlationId: string} } param0
   *
   * @returns {{ topic: string, body: RevokeDraftDeployFromUser, correlationId:string}}
   */
  serialize: ({companyId, correlationId, txDetails, userId}) => {
    return {
      topic: COSMOS_REVOKE_DRAFT_DEPLOY_FROM_USER_OK,
      correlationId,
      body: {
        companyId,
        txDetails,
        userId,
      },
    };
  },

  parse: ({body: {companyId, txDetails, userId}, correlationId}) => ({
    companyId,
    correlationId,
    txDetails,
    userId,
  }),

  validate: validatorFactory(cosmosRevokeDraftDeployFromUserOkSchema),

  schema: cosmosRevokeDraftDeployFromUserOkSchema,
};
