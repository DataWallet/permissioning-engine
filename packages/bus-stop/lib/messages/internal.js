import TOPICS from '../topics';
import validatorFactory from './utils/validator-factory';

const {INTERNAL_ERROR} = TOPICS;

const newInternalError = {
  type: 'object',
  properties: {
    error: {
      type: 'object',
      properties: {
        message: {type: 'string'},
        stack: {type: 'string'},
      },
    },
    originalMessage: {type: 'string'},
    logs: {type: 'array'},
  },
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

  parse: ({logs, originalMessage, error}) => {
    return {
      logs,
      originalMessage,
      error,
    };
  },

  validate: validatorFactory(newInternalError),

  schema: newInternalError,
};
