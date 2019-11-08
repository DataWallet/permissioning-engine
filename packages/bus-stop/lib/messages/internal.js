import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';

const {INTERNAL_ERROR} = TOPICS;

const newInternalError = {
  type: 'object',
  properties: {
    originalMessage: {type: 'string'},
    logs: {type: 'array'},
  },
  // required: ['origin', 'payload', 'requestId', 'type', 'userId'],
  // additionalProperties: isLive,
};

/**
 * @typedef {import('./types').MandatoryOptions} MandatoryOptions
 * @typedef {import('./types').MandatoryBodyOptions} MandatoryBodyOptions
 */

// eslint-disable-next-line import/prefer-default-export
export const NewInternalError = {
  /**
   * @typedef {{
   *   originalMessage: {[x: string]: any},
   *   error: {string},
   * } & MandatoryBodyOptions} NewInternalError
   *
   * @param { NewInternalError } param0
   *
   * @returns {{ body: NewInternalError } & MandatoryOptions}
   */
  serialize: ({originalMessage, logs, error}) => {
    return {
      topic: INTERNAL_ERROR,
      body: {
        originalMessage,
        logs,
        error,
      },
    };
  },

  parse: ({logs, originalMessage}) => {
    return {
      logs,
      originalMessage,
    };
  },

  validate: validatorFactory(newInternalError),

  schema: newInternalError,
};
