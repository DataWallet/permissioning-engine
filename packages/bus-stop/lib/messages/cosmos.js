import * as R from 'ramda';
import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import TOPICS from '../topics';
import {NewRequest, UpdateRequestStatus} from './request';
import {UserChoiceChange} from './user-choice-change';
import validatorFactory from './utils/validator-factory';
import {ChangeCanDeployDraft} from './roles';

const cosmosOkSchema = {
  type: 'object',
  properties: {
    txDetails: {type: 'object'},
    publicKey: {type: 'string'},
  },
  required: ['txDetails', 'publicKey'],
};

const cosmosUserChoiceChangeOkSchema = {
  allOf: [R.dissoc('additionalProperties', UserChoiceChange.schema)],
};

export const CosmosUserChoiceChangeOk = {
  /**
   * @typedef {{
   *  userId: string,
   *  companyId: string,
   *  choosableId: string,
   *  choosableType: string,
   *  optIn: boolean,
   *  txDetails: {[x: string]: any},
   *  email: string,
   *  choiceId: string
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
    choosableId,
    choosableType,
    userId,
    email,
    choiceId,
  }) => {
    return {
      topic: TOPICS.COSMOS_USER_CHOICE_CHANGE_OK,
      correlationId,
      body: {
        companyId,
        optIn,
        txDetails,
        choosableId,
        choosableType,
        userId,
        email,
        choiceId,
      },
    };
  },
  parse: ({
    correlationId,
    body: {
      companyId,
      optIn,
      txDetails,
      choosableId,
      choosableType,
      userId,
      email,
      choiceId,
    },
  }) => ({
    companyId,
    correlationId,
    optIn,
    txDetails,
    choosableId,
    choosableType,
    userId,
    email,
    choiceId,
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
   *  origin: string,
   *  userId: string,
   *  requestId: string,
   *  companyId: string,
   *  publicKey: string,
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
    origin,
    companyId,
    correlationId,
    payload,
    requestId,
    txDetails,
    type,
    userId,
    publicKey,
  }) => {
    if (!Object.values(ACTIONS).includes(type)) {
      throw new Error(`Invalid action ${type} for request ${requestId}`);
    }
    return {
      topic: COSMOS_NEW_REQUEST_OK,
      correlationId,
      body: {
        origin,
        companyId,
        payload,
        requestId,
        txDetails,
        type,
        userId,
        publicKey,
      },
    };
  },

  parse: ({
    body: {
      origin,
      companyId,
      payload,
      requestId,
      txDetails,
      type,
      userId,
      publicKey,
    },
    correlationId,
  }) => ({
    origin,
    companyId,
    correlationId,
    payload,
    requestId,
    txDetails,
    type,
    userId,
    publicKey,
  }),

  validate: validatorFactory(cosmosNewRequestOkSchema),

  schema: cosmosNewRequestOkSchema,
};

const cosmosUpdateRequestStatusOkSchema = {
  allOf: [R.dissoc('additionalProperties', UpdateRequestStatus.schema)],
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

const {COSMOS_CHANGE_CAN_DEPLOY_DRAFT_OK} = TOPICS;

const cosmosChangeCanDeployDraftOkSchema = {
  allOf: [
    R.dissoc('additionalProperties', ChangeCanDeployDraft.schema),
    cosmosOkSchema,
  ],
};

export const CosmosChangeCanDeployDraftOk = {
  /**
   * @typedef {{
   *  userId: string,
   *  permission: boolean,
   *  companyId: string,
   *  txDetails: {[x: string]: any}
   * }} ChangeCanDeployDraft
   *
   * @param { ChangeCanDeployDraft & {correlationId: string} } param0
   *
   * @returns {{ topic: string, body: ChangeCanDeployDraft, correlationId:string}}
   */
  serialize: ({companyId, permission, correlationId, txDetails, userId}) => {
    return {
      topic: COSMOS_CHANGE_CAN_DEPLOY_DRAFT_OK,
      correlationId,
      body: {
        companyId,
        permission,
        txDetails,
        userId,
      },
    };
  },

  parse: ({
    body: {companyId, permission, txDetails, userId},
    correlationId,
  }) => ({
    companyId,
    correlationId,
    permission,
    txDetails,
    userId,
  }),

  validate: validatorFactory(cosmosChangeCanDeployDraftOkSchema),

  schema: cosmosChangeCanDeployDraftOkSchema,
};
