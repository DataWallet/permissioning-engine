import schemaConfig from './utils/schema-config';
import validatorFactory from './utils/validator-factory';
import TOPICS from '../topics';

const categorySchema = {
  type: 'object',
  properties: {
    id: {type: 'string'},
    name: {type: 'string', errorMessage: 'A title is required.'},
    description: {
      type: 'string',
      errorMessage: 'A valid description is required.',
    },
    useCasesDisplayOrder: {
      type: 'array',
      items: {type: 'string'},
      minItems: 1,
      errorMessage: 'At least one (1) valid use case is required.',
    },
  },
  required: ['id', 'name', 'description', 'useCasesDisplayOrder'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const dataSourceSchema = {
  type: 'object',
  properties: {
    id: {type: 'string'},
    name: {type: 'string', errorMessage: 'A title is required.'},
    description: {
      type: 'string',
      errorMessage: 'A valid description is required.',
    },
  },
  required: ['id', 'name', 'description'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const businessCategoriesSchema = {
  type: 'object',
  properties: {
    id: {type: 'string'},
    title: {type: 'string'},
    description: {
      type: ['string', 'null'],
    },
  },
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const dataPointGroupSchema = {
  type: 'object',
  properties: {
    id: {type: 'string'},
    name: {type: 'string', errorMessage: 'A title is required.'},
    description: {
      type: 'string',
      errorMessage: 'A valid description is required.',
    },
    externalId: {
      type: ['string', 'null'],
      errorMessage: 'A valid external ID is required.',
    },
    ccpaPITag: {type: 'string', errorMessage: 'A valid CCPA Tag is required.'},
    requiredMessage: {
      type: ['string', 'null'],
    },
    businessCategories: {
      type: 'array',
      items: {type: 'object'},
    },
    dataSources: {
      type: 'array',
      items: {type: 'string'},
      minItems: 1,
      errorMessage: 'At least one (1) valid data source is required.',
    },
  },
  required: ['id', 'name', 'description', 'ccpaPITag', 'dataSources'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const useCaseSchema = {
  type: 'object',
  properties: {
    id: {type: 'string'},
    name: {type: 'string', errorMessage: 'A valid title is required.'},
    shortDescription: {
      type: 'string',
      errorMessage: 'A short description is required.',
    },
    longDescription: {
      type: 'string',
      errorMessage: 'A valid long description is required.',
    },
    optInByDefault: {type: 'boolean'},
    warningMessage: {
      type: ['string', 'null'],
    },
    requiredMessage: {
      type: ['string', 'null'],
    },
    useCaseCategoryId: {type: 'string'},
    dataPointGroups: {
      type: 'array',
      items: {type: 'string'},
      minItems: 1,
      errorMessage: 'At least one (1) valid data object is required.',
    },
  },
  required: [
    'id',
    'name',
    'shortDescription',
    'longDescription',
    'optInByDefault',
    'warningMessage',
    'requiredMessage',
    'useCaseCategoryId',
    'dataPointGroups',
  ],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const displayOrderDefinitionSchema = {
  type: 'object',
  properties: {
    dataSources: {
      type: 'array',
      items: {type: 'string'},
    },
    dataPointGroups: {
      type: 'array',
      items: {type: 'string'},
    },
    useCaseCategories: {
      type: 'array',
      items: {type: 'string'},
    },
  },
  required: ['dataSources', 'dataPointGroups', 'useCaseCategories'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const draftSchema = {
  type: 'object',
  properties: {
    categories: {
      type: 'array',
      items: categorySchema,
    },
    useCases: {
      type: 'array',
      items: useCaseSchema,
    },
    dataSources: {
      type: 'array',
      items: dataSourceSchema,
    },
    businessCategories: {
      type: 'array',
      items: businessCategoriesSchema,
    },
    dataPointGroups: {
      type: 'array',
      items: dataPointGroupSchema,
    },
    dataDisplayOrder: displayOrderDefinitionSchema,
    personalization: {type: 'object'},
    settings: {type: 'object'},
    userId: {type: 'string'},
    companyId: {type: 'string'},
    draftId: {type: 'string'},
  },
  required: [
    'categories',
    'useCases',
    'dataSources',
    'dataPointGroups',
    'dataDisplayOrder',
    'personalization',
    'settings',
    'draftId',
  ],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const cosmosPublishedSchema = {
  type: 'object',
  properties: {
    draft: draftSchema,
    txDetails: {
      type: 'object',
      properties: {
        hash: {
          type: 'string',
        },
      },
      required: ['hash'],
    },
  },
  required: ['draft', 'txDetails'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const errorSchema = {
  type: 'object',
  properties: {
    draft: draftSchema,
    error: {type: 'string'},
  },
  required: ['draft', 'error'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

/**
 * @typedef {{id: string, name: string, description: string, useCasesDisplayOrder: number[]}} Category
 * @typedef {{id: string, name: string, externalId: string, ccpaPITag: string, description: string, dataSources: string[]}} DataPointGroup
 * @typedef {{id: string, name: string, shortDescription: string, longDescription: string, optInByDefault: boolean, warningMessage: string, requiredMessage: string, useCaseCategoryId: string, dataPointGroups: string[]}} UseCase
 * @typedef {{id: string, name: string, description: string}} DataSource
 * @typedef {{dataSources: string[], dataPointGroups: string[], useCaseCategories: string[]}} DisplayOrderDefinition
 * @typedef {{[x: string]: string|number|Json}} Json
 * @typedef {{
 * categories: Category[],
 * useCases: UseCase[],
 * dataSources: DataSource[],
 * dataPointGroups: DataPointGroup[],
 * dataDisplayOrder: DisplayOrderDefinition,
 * companyId: string,
 * draftId: string,
 * userId: string,
 * personalization: Json
 * settings: Json
 * }} Draft
 *
 * @typedef {{hash?: string}} TxDetails
 */

// eslint-disable-next-line import/prefer-default-export
export const NewPublishedDraft = {
  /**
   * @param {Draft} draft the draft
   * @returns {{ topic: TOPICS.NEW_PUBLISHED_DRAFT, body: Draft}}
   */
  serialize: draft => ({
    topic: TOPICS.NEW_PUBLISHED_DRAFT,
    body: draft,
  }),
  /**
   * @param {{body: Buffer}} message the message
   * @returns {Draft}
   */
  parse: message => message.body,

  schema: draftSchema,
  validate: validatorFactory(draftSchema, {withErrorPlugin: true}),
};

export const PublishedDraftSuccess = {
  /**
   * @param {{draft: Draft, txDetails: TxDetails}} param0
   * @returns {{ topic: TOPICS.PUBLISHED_DRAFT_SUCCESS, body: {draft: Draft, txDetails: TxDetails}}}
   */
  serialize: ({draft, txDetails}) => ({
    topic: TOPICS.PUBLISHED_DRAFT_SUCCESS,
    body: {
      draft,
      txDetails,
    },
  }),
  /**
   * @param {{body: Buffer}} message the message
   * @returns {{draft: Draft, txDetails: TxDetails}}
   */
  parse: message => message.body,

  schema: cosmosPublishedSchema,
  validate: validatorFactory(cosmosPublishedSchema),
};

export const PublishedDraftError = {
  /**
   * @param {{draft: Draft, error: string}} errors with the draft
   * @returns {{ topic: TOPICS.PUBLISHED_DRAFT_ERROR, body: {draft: Draft, error: string}}}
   */
  serialize: ({draft, error}) => ({
    topic: TOPICS.PUBLISHED_DRAFT_ERROR,
    body: {draft, error},
  }),
  /**
   * @param {{body: Buffer}} message the message
   * @returns {{draft: Draft, error: string}}
   */
  parse: message => message.body,

  schema: errorSchema,
  validate: validatorFactory(errorSchema),
};
