import TOPICS from '../topics';

/*
  {
  "categories": [
    {
      "id": "1",
      "title": "qweqwe",
      "description": "qweqwe",
      "useCasesDisplayOrder": [
        1
      ]
    }
  ],
  "useCases": [
    {
      "id": 1,
      "title": "Direct mail to cusomer home",
      "shortDescription": "I can't get no... inspiration!",
      "longDescription": null,
      "defaultSetting": true,
      "warningMessage": null,
      "requiredMessage": null,
      "useCaseCategoryId": 1,
      "dataPointGroups": [
        {
          "id": "1",
          "title": "Financial information",
          "dataObjectId": "12331231232",
          "description": "Billing history and payment methods."
        }
      ]
    }
  ],
  "dataSources": [
    {
      "id": "1",
      "name": "ewrg",
      "description": "erg"
    }
  ],
  "dataPointGroups": [
    {
      "id": "1",
      "title": "erg",
      "description": "erg",
      "dataObjectId": "eqrg"
    }
  ],
  "dataDisplayOrder": {
    "dataSources": [
      1
    ],
    "dataPointGroups": [
      1
    ],
    "useCaseCategories": [
      1
    ]
  }
}
*/

const jsonBody = data => Buffer.from(JSON.stringify(data), 'utf8');
const parseJsonBody = buf => JSON.parse(buf.toString());

/**
 * @typedef {{id: string, title: string, description: string, useCasesDisplayOrder: number[]}} Category
 * @typedef {{id: string, title: string, dataObjectId: string, description: string}} DataPointGroup
 * @typedef {{id: string, title: string, shortDescription: string, longDescription: string, defaultSetting: boolean, warningMessage: string, requiredMessage: string, useCaseCategoryId: string, dataPointGroups: DataPointGroup[]}} UseCase
 * @typedef {{id: string, name: string, description: string}} DataSource
 * @typedef {{dataSources: string[], dataPointGroups: string[], useCaseCategories: string[]}} DisplayOrderDefinition
 * @typedef {{ categories: Category[], useCases: UseCase[], dataSources: DataSource[], dataPointGroups: DataPointGroup[] dataDisplayOrder: DisplayOrderDefinition }} Draft
 *
 * @param {Draft} draft the draft
 * @returns {{ topic: TOPICS.NEW_PUBLISHED_DRAFT, body: Buffer}}
 */
function newPublishedDraft(draft) {
  return {
    topic: TOPICS.NEW_PUBLISHED_DRAFT,
    body: jsonBody(draft),
  };
}

/**
 * @param {{body: Buffer}} message the message
 * @returns {Draft}
 */
function parseNewPublishedDraft(message) {
  return parseJsonBody(message.body);
}

// eslint-disable-next-line import/prefer-default-export
export const NewPublishedDraft = {
  serialize: newPublishedDraft,
  parse: parseNewPublishedDraft,
};
