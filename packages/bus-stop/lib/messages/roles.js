import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';
import schemaConfig from './utils/schema-config';

const {GRANT_DRAFT_DEPLOY_TO_USER, REVOKE_DRAFT_DEPLOY_FROM_USER} = TOPICS;

const grantDraftDeployToUserSchema = {
  type: 'object',
  properties: {
    userId: {type: 'string'},
  },
  required: ['userId'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

// eslint-disable-next-line import/prefer-default-export
export const GrantDraftDeployToUser = {
  /**
   * @typedef {{ userId: string, companyId: string }} GrantDraftDeployToUser
   *
   * @param { GrantDraftDeployToUser & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: GrantDraftDeployToUser, correlationId: string}}
   */
  serialize: ({userId, companyId, correlationId}) => {
    return {
      topic: GRANT_DRAFT_DEPLOY_TO_USER,
      correlationId,
      body: {
        userId,
        companyId,
      },
    };
  },

  parse: ({correlationId, body: {userId, companyId}}) => {
    return {userId, companyId, correlationId};
  },

  validate: validatorFactory(grantDraftDeployToUserSchema),
  schema: grantDraftDeployToUserSchema,
};

const revokeDraftDeployFromUserSchema = {
  type: 'object',
  properties: {
    userId: {type: 'string'},
  },
  required: ['userId'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

// eslint-disable-next-line import/prefer-default-export
export const RevokeDraftDeployFromUser = {
  /**
   * @typedef {{ userId: string, companyId: string }} RevokeDraftDeployFromUser
   *
   * @param { RevokeDraftDeployFromUser & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: RevokeDraftDeployFromUser, correlationId: string}}
   */
  serialize: ({userId, companyId, correlationId}) => {
    return {
      topic: REVOKE_DRAFT_DEPLOY_FROM_USER,
      correlationId,
      body: {
        userId,
        companyId,
      },
    };
  },

  parse: ({correlationId, body: {userId, companyId}}) => {
    return {userId, companyId, correlationId};
  },

  validate: validatorFactory(revokeDraftDeployFromUserSchema),
  schema: revokeDraftDeployFromUserSchema,
};
