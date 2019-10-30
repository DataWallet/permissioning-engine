import TOPICS from '../topics';

/**
 * @typedef {{id: string, name: string, description: string, useCasesDisplayOrder: number[]}} Category
 * @typedef {{id: string, name: string, dataObjectId: string, description: string}} DataPointGroup
 * @typedef {{id: string, name: string, shortDescription: string, longDescription: string, optInByDefault: boolean, warningMessage: string, requiredMessage: string, useCaseCategoryId: string, dataPointGroups: DataPointGroup[]}} UseCase
 * @typedef {{id: string, name: string, description: string}} DataSource
 * @typedef {{dataSources: string[], dataPointGroups: string[], useCaseCategories: string[]}} DisplayOrderDefinition
 * @typedef {{ categories: Category[], useCases: UseCase[], dataSources: DataSource[], dataPointGroups: DataPointGroup[] dataDisplayOrder: DisplayOrderDefinition, companyId: string }} Draft
 *
 * @param {Draft} draft the draft
 * @returns {{ topic: TOPICS.NEW_PUBLISHED_DRAFT, body: Draft}}
 */
function newPublishedDraft(draft) {
  return {
    topic: TOPICS.NEW_PUBLISHED_DRAFT,
    body: draft,
  };
}

/**
 * @param {{body: Buffer}} message the message
 * @returns {Draft}
 */
function parseNewPublishedDraft(message) {
  return message.body;
}

// eslint-disable-next-line import/prefer-default-export
export const NewPublishedDraft = {
  serialize: newPublishedDraft,
  parse: parseNewPublishedDraft,
};

export const PublishedDraftSuccess = {
  /**
   * @param {Draft} draft the draft
   * @returns {{ topic: TOPICS.PUBLISHED_DRAFT_SUCCESS, body: Draft}}
   */
  serialize: draft => ({
    topic: TOPICS.PUBLISHED_DRAFT_SUCCESS,
    body: draft,
  }),
  /**
   * @param {{body: Buffer}} message the message
   * @returns {Draft}
   */
  parse: message => message.body,
};
