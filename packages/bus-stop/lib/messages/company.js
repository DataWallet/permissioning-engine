import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';
import schemaConfig from './utils/schema-config';

const {NEW_COMPANY, NEW_COMPANY_VERIFIED, EXTEND_TRIAL} = TOPICS;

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
   * @typedef {{ id: string }} NewCompanyVerified
   *
   * @param { NewCompany & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: NewCompanyVerified, correlationId: string}}
   */
  serialize: ({id, correlationId, email}) => {
    return {
      topic: NEW_COMPANY_VERIFIED,
      correlationId,
      body: {
        id,
        email,
      },
    };
  },
  parse: ({body: {id, email}}) => {
    return {id, email};
  },

  validate: validatorFactory(newCompanyVerifiedSchema),
  schema: newCompanyVerifiedSchema,
};

const extendTrialSchema = {
  type: 'object',
  properties: {
    days: {type: 'number'},
    id: {type: 'string'},
  },
  required: ['id', 'days'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

// eslint-disable-next-line import/prefer-default-export
export const ExtendTrial = {
  /**
   * @typedef {{ id: string, days: number }} NewCompany
   *
   * @param { ExtendTrial & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: ExtendTrial, correlationId: string}}
   */
  serialize: ({id, days, correlationId}) => {
    return {
      topic: EXTEND_TRIAL,
      correlationId,
      body: {
        id,
        days,
      },
    };
  },

  parse: ({body: {id, days}}) => {
    return {id, days};
  },

  validate: validatorFactory(extendTrialSchema),
  schema: extendTrialSchema,
};
