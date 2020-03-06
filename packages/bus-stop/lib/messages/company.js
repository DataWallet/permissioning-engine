import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';
import schemaConfig from './utils/schema-config';

const {NEW_COMPANY, NEW_COMPANY_VERIFIED} = TOPICS;

const newCompanySchema = {
  type: 'object',
  properties: {
    cosmosRestUrl: {type: 'string'},
    id: {type: 'string'},
  },
  required: ['id'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const newCompanyVerifiedSchema = {
  type: 'object',
  properties: {
    id: {type: 'string'},
    userName: {type: 'string'},
    companyName: {type: 'string'},
    email: {type: 'string'},
  },
  required: ['email'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

export const NewCompany = {
  /**
   * @typedef {{ id: string, cosmosRestUrl: string }} NewCompany
   *
   * @param { NewCompany & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: NewCompany, correlationId: string}}
   */
  serialize: ({id, cosmosRestUrl, correlationId}) => {
    return {
      topic: NEW_COMPANY,
      correlationId,
      body: {
        id,
        cosmosRestUrl,
      },
    };
  },

  parse: ({body: {id, cosmosRestUrl}}) => {
    return {id, cosmosRestUrl};
  },

  validate: validatorFactory(newCompanySchema),
  schema: newCompanySchema,
};

export const NewCompanyVerified = {
  /**
   * @typedef {{ id: string, userName: string, companyName: string }} NewCompanyVerified
   *
   * @param { NewCompany & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: NewCompanyVerified, correlationId: string}}
   */
  serialize: ({id, correlationId, email, userName, companyName}) => {
    return {
      topic: NEW_COMPANY_VERIFIED,
      correlationId,
      body: {
        id,
        email,
        userName,
        companyName,
      },
    };
  },

  parse: ({body: {id, email, userName, companyName}}) => {
    return {id, email, userName, companyName};
  },

  validate: validatorFactory(newCompanyVerifiedSchema),
  schema: newCompanyVerifiedSchema,
};
