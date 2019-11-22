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
   * @param { GrantDraftDeployToUser } param0
   *
   * @returns {{topic: string, body: GrantDraftDeployToUser}}
   */
  serialize: ({userId, companyId}) => {
    return {
      topic: GRANT_DRAFT_DEPLOY_TO_USER,
      body: {
        userId,
        companyId,
      },
    };
  },

  parse: ({body: {userId}}) => {
    return {userId};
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
   * @param { RevokeDraftDeployFromUser } param0
   *
   * @returns {{topic: string, body: RevokeDraftDeployFromUser}}
   */
  serialize: ({userId, companyId}) => {
    return {
      topic: REVOKE_DRAFT_DEPLOY_FROM_USER,
      body: {
        userId,
        companyId,
      },
    };
  },

  parse: ({body: {userId}}) => {
    return {userId};
  },

  validate: validatorFactory(revokeDraftDeployFromUserSchema),
  schema: revokeDraftDeployFromUserSchema,
};
