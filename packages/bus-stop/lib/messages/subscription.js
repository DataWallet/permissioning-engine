import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';
import schemaConfig from './utils/schema-config';

const {NEW_SUBSCRIPTION, UPDATE_SUBSCRIPTION} = TOPICS;

const newSubscriptionSchema = {
  type: 'object',
  properties: {
    companyId: {type: 'string'},
    status: {type: 'string'},
    planId: {type: 'string'},
  },
  required: ['companyId', 'status', 'planId'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const updateSubscriptionSchema = {
  type: 'object',
  properties: {
    companyId: {type: 'string'},
    status: {type: 'string'},
    planId: {type: 'string'},
  },
  required: ['companyId', 'status', 'planId'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

export const NewSubscription = {
  /**
   * @typedef {{ companyId: string, planId: string, status: string }} NewSubscription
   *
   * @param { NewSubscription & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: NewSubscription, correlationId: string}}
   */
  serialize: ({
    companyId,
    correlationId,
    planId,
    status,
    stripeCustomerId,
    stripeSubscriptionId,
  }) => {
    return {
      topic: NEW_SUBSCRIPTION,
      correlationId,
      body: {
        companyId,
        planId,
        status,
        stripeCustomerId,
        stripeSubscriptionId,
      },
    };
  },

  parse: ({
    body: {companyId, status, planId, stripeCustomerId, stripeSubscriptionId},
  }) => {
    return {companyId, status, planId, stripeCustomerId, stripeSubscriptionId};
  },

  validate: validatorFactory(newSubscriptionSchema),
  schema: newSubscriptionSchema,
};

export const UpdateSubscription = {
  /**
   * @typedef {{ status: string, companyId: string }} UpdateSubscription
   *
   * @param { UpdateSubscription & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: UpdateSubscription, correlationId: string}}
   */
  serialize: ({correlationId, companyId, planId, status}) => {
    return {
      topic: UPDATE_SUBSCRIPTION,
      correlationId,
      body: {
        companyId,
        planId,
        status,
      },
    };
  },

  parse: ({body: {status, companyId, planId}}) => {
    return {
      status,
      companyId,
      planId,
    };
  },

  validate: validatorFactory(updateSubscriptionSchema),
  schema: updateSubscriptionSchema,
};
