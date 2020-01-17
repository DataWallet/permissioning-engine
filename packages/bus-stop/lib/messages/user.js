import schemaConfig from './utils/schema-config';
import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';

const {NEW_USER_PRIVATE_KEY} = TOPICS;

const newUserPrivateKeySchema = {
  type: 'object',
  properties: {
    companyId: {type: 'string'},
    privateKey: {type: 'string'},
    userId: {type: 'string'},
  },
  required: ['companyId', 'userId', 'privateKey'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

// eslint-disable-next-line import/prefer-default-export
export const NewUserPrivateKey = {
  /**
   * @typedef {{ userId: string, privateKey: string, companyId: string }} NewUserPrivateKey
   *
   * @param { NewUserPrivateKey } param0
   *
   * @returns {{ topic: string, body: NewUserPrivateKey }}
   */
  serialize: ({companyId, privateKey, userId}) => {
    return {
      topic: NEW_USER_PRIVATE_KEY,
      body: {
        companyId,
        privateKey,
        userId,
      },
    };
  },

  parse: ({correlationId, body: {companyId, privateKey, userId}}) => {
    return {
      companyId,
      correlationId,
      userId,
      privateKey,
    };
  },

  validate: validatorFactory(newUserPrivateKeySchema),

  schema: newUserPrivateKeySchema,
};
