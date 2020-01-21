import schemaConfig from './utils/schema-config';
import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';

const {NEW_USER_PRIVATE_KEY} = TOPICS;

const newUserPrivateKeySchema = {
  type: 'object',
  properties: {
    privateKey: {type: 'string'},
    userId: {type: 'string'},
  },
  required: ['userId', 'privateKey'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

// eslint-disable-next-line import/prefer-default-export
export const NewUserPrivateKey = {
  /**
   * @typedef {{ userId: string, privateKey: string }} NewUserPrivateKey
   *
   * @param { NewUserPrivateKey } param0
   *
   * @returns {{ topic: string, body: NewUserPrivateKey }}
   */
  serialize: ({privateKey, userId}) => {
    return {
      topic: NEW_USER_PRIVATE_KEY,
      body: {
        privateKey,
        userId,
      },
    };
  },

  parse: ({correlationId, body: {privateKey, userId}}) => {
    return {
      correlationId,
      userId,
      privateKey,
    };
  },

  validate: validatorFactory(newUserPrivateKeySchema),

  schema: newUserPrivateKeySchema,
};
