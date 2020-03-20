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
    stripeCustomerId: {type: 'string'},
    createdAt: {type: 'number'},
    cancelAtPeriodEnd: {type: 'boolean'},
    currentPeriodEnd: {type: 'number'},
    canceledAt: {type: ['number', 'null']},
  },
  required: [
    'companyId',
    'status',
    'planId',
    'stripeCustomerId',
    'createdAt',
    'currentPeriodEnd',
    'cancelAtPeriodEnd',
  ],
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

/**
 * @typedef {{
 * companyId: string
 * status: string
 * planId: string
 * createdAt: Date
 * stripeCustomerId: string
 * cancelAtPeriodEnd: string
 * currentPeriodEnd: Date
 * canceledAt: Date
 * }} UpdatedSubscription
 */

export const UpdateSubscription = {
  /**
   * @param { UpdatedSubscription & {correlationId: string} } param0
   *
   * @returns {{topic: string, body: UpdatedSubscription, correlationId: string}}
   */
  serialize: ({
    correlationId,
    companyId,
    status,
    planId,
    createdAt,
    stripeCustomerId,
    cancelAtPeriodEnd,
    currentPeriodEnd,
    canceledAt,
  }) => {
    return {
      topic: UPDATE_SUBSCRIPTION,
      correlationId,
      body: {
        companyId,
        status,
        planId,
        createdAt: createdAt.getTime(),
        stripeCustomerId,
        cancelAtPeriodEnd,
        currentPeriodEnd: currentPeriodEnd.getTime(),
        canceledAt: canceledAt ? canceledAt.getTime() : null,
      },
    };
  },

  /**
   * @returns {UpdatedSubscription} updatedSubscription
   */
  parse: ({
    body: {
      companyId,
      status,
      planId,
      createdAt,
      stripeCustomerId,
      cancelAtPeriodEnd,
      currentPeriodEnd,
      canceledAt,
    },
  }) => {
    return {
      companyId,
      status,
      planId,
      createdAt: new Date(createdAt),
      stripeCustomerId,
      cancelAtPeriodEnd,
      currentPeriodEnd: new Date(currentPeriodEnd),
      canceledAt: canceledAt ? new Date(canceledAt) : null,
    };
  },

  validate: validatorFactory(updateSubscriptionSchema),
  schema: updateSubscriptionSchema,
};
