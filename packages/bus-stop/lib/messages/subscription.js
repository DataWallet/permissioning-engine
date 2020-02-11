import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';
import schemaConfig from './utils/schema-config';

const {NEW_SUBSCRIPTION, UPDATE_SUBSCRIPTION} = TOPICS;

const newSubscriptionSchema = {
  type: 'object',
  properties: {
    companyId: {type: 'string'},
    stripeSubscriptionId: {type: 'string'},
    stripeCustomerId: {type: 'string'},
    status: {type: 'string'},
  },
  required: ['companyId', 'stripeSubscriptionId', 'stripeCustomerId', 'status'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

const updateSubscriptionSchema = {
  type: 'object',
  properties: {
    stripeSubscriptionId: {type: 'string'},
    stripeCustomerId: {type: 'string'},
    status: {type: 'string'},
  },
  required: ['stripeSubscriptionId', 'stripeCustomerId'],
  additionalProperties: schemaConfig.allowAdditionalProperties,
};

export const NewSubscription = {
  /**
   * @typedef {{ companyId: string, stripeSubscriptionId: string, stripeCustomerId: string, status: string }} NewSubscription
   *
   * @param { NewSubscription & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: NewSubscription, correlationId: string}}
   */
  serialize: ({
    companyId,
    correlationId,
    stripeCustomerId,
    stripeSubscriptionId,
    status,
  }) => {
    return {
      topic: NEW_SUBSCRIPTION,
      correlationId,
      body: {
        companyId,
        stripeCustomerId,
        stripeSubscriptionId,
        status,
      },
    };
  },

  parse: ({
    body: {companyId, stripeCustomerId, stripeSubscriptionId, status},
  }) => {
    return {companyId, stripeCustomerId, stripeSubscriptionId, status};
  },

  validate: validatorFactory(newSubscriptionSchema),
  schema: newSubscriptionSchema,
};

export const UpdateSubscription = {
  /**
   * @typedef {{ status: string, stripeSubscriptionId: string, stripeCustomerId }} UpdateSubscription
   *
   * @param { UpdateSubscription & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: UpdateSubscription, correlationId: string}}
   */
  serialize: ({
    correlationId,
    status,
    stripeCustomerId,
    stripeSubscriptionId,
  }) => {
    return {
      topic: UPDATE_SUBSCRIPTION,
      correlationId,
      body: {
        status,
        stripeCustomerId,
        stripeSubscriptionId,
      },
    };
  },

  parse: ({body: {status, stripeCustomerId, stripeSubscriptionId}}) => {
    return {
      status,
      stripeCustomerId,
      stripeSubscriptionId,
    };
  },

  validate: validatorFactory(updateSubscriptionSchema),
  schema: updateSubscriptionSchema,
};
