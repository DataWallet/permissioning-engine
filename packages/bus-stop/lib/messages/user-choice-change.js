import schemaConfig from './utils/schema-config';
import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';

const userChoiceChangeSchema = {
  type: 'object',
  properties: {
    companyId: {type: 'string'},
    optIn: {type: 'boolean'},
    useCaseId: {type: 'string'},
    userId: {type: 'string'},
    email: {type: 'string'},
  },
  required: ['companyId', 'optIn', 'useCaseId', 'userId'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

// eslint-disable-next-line import/prefer-default-export
export const UserChoiceChange = {
  /**
   * @typedef {{userId: string, companyId: string, useCaseId: string, optIn: boolean, email?: string}} ChangeBody
   *
   * @param {{ChangeBody & correlationId: string}} param0
   *
   * @returns {{topic: TOPICS.USER_CHOICE_CHANGE, body: OptOutBody, correlationId: string}}
   */
  serialize: ({userId, companyId, useCaseId, correlationId, optIn, email}) => {
    return {
      topic: TOPICS.USER_CHOICE_CHANGE,
      correlationId,
      body: {
        userId,
        companyId,
        useCaseId,
        optIn,
        email,
      },
    };
  },
  parse: ({body: {companyId, optIn, useCaseId, userId, email}}) => {
    return {
      companyId,
      optIn,
      useCaseId,
      userId,
      email,
    };
  },
  schema: userChoiceChangeSchema,
  validate: validatorFactory(userChoiceChangeSchema),
};
