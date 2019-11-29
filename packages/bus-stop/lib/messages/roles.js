import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';
import schemaConfig from './utils/schema-config';

const {CHANGE_CAN_DEPLOY_DRAFT} = TOPICS;

const changeCanDeployDraftSchema = {
  type: 'object',
  properties: {
    userId: {type: 'string'},
    permission: {type: 'boolean'},
  },
  required: ['userId', 'permission'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

// eslint-disable-next-line import/prefer-default-export
export const ChangeCanDeployDraft = {
  /**
   * @typedef {{ userId: string, permission: boolean, companyId: string }} ChangeCanDeployDraft
   *
   * @param { ChangeCanDeployDraft & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: ChangeCanDeployDraft, correlationId: string}}
   */
  serialize: ({userId, permission, companyId, correlationId}) => {
    return {
      topic: CHANGE_CAN_DEPLOY_DRAFT,
      correlationId,
      body: {
        userId,
        permission,
        companyId,
      },
    };
  },

  parse: ({correlationId, body: {userId, permission, companyId}}) => {
    return {userId, permission, companyId, correlationId};
  },

  validate: validatorFactory(changeCanDeployDraftSchema),
  schema: changeCanDeployDraftSchema,
};
