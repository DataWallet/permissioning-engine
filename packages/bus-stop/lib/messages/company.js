import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';
import schemaConfig from './utils/schema-config';

const {NEW_COMPANY} = TOPICS;

const newCompanySchema = {
  type: 'object',
  properties: {
    cosmosRestUrl: {type: 'string'},
    id: {type: 'string'},
  },
  required: ['cosmosRestUrl', 'id'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

// eslint-disable-next-line import/prefer-default-export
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
