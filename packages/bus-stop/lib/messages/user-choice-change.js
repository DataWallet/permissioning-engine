import schemaConfig from './utils/schema-config';
import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';

export const CHOOSABLE_TYPES = {
  USE_CASE: 'use-case',
  BUSINESS_CATEGORY_SALE: 'business-category-sale',
};

const userChoiceChangeSchema = {
  type: 'object',
  properties: {
    companyId: {type: 'string'},
    optIn: {type: 'boolean'},
    choosableId: {type: 'string'},
    choosableType: {
      type: 'string',
      pattern: `^(${Object.values(CHOOSABLE_TYPES).join('|')})$`,
    },
    choiceId: {type: 'string'},
    userId: {type: 'string'},
    email: {type: 'string'},
  },
  required: [
    'companyId',
    'optIn',
    'choosableId',
    'choosableType',
    'userId',
    'choiceId',
  ],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

// eslint-disable-next-line import/prefer-default-export
export const UserChoiceChange = {
  /**
   * @typedef {{userId: string, companyId: string, choosableId: string, choosableType: string, optIn: boolean, email?: string, choiceId: string}} ChangeBody
   *
   * @param {ChangeBody & {correlationId: string}} param0
   *
   * @returns {{topic: TOPICS.USER_CHOICE_CHANGE, body: OptOutBody, correlationId: string}}
   */
  serialize: ({
    userId,
    companyId,
    choosableId,
    choosableType,
    correlationId,
    optIn,
    email,
    choiceId,
    useAdminWallet,
  }) => {
    return {
      topic: TOPICS.USER_CHOICE_CHANGE,
      correlationId,
      body: {
        userId,
        companyId,
        choosableId,
        choosableType,
        optIn,
        email,
        choiceId,
        useAdminWallet,
      },
    };
  },
  parse: ({
    body: {
      companyId,
      optIn,
      choosableId,
      choosableType,
      userId,
      email,
      choiceId,
      useAdminWallet,
    },
  }) => {
    return {
      companyId,
      optIn,
      choosableId,
      choosableType,
      userId,
      email,
      choiceId,
      useAdminWallet,
    };
  },
  schema: userChoiceChangeSchema,
  validate: validatorFactory(userChoiceChangeSchema),
};
