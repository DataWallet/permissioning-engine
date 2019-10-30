/**
 * An internal error occurred. Operator intervention may be required to resume
 * normal operation.
 */
export const INTERNAL_ERROR = 'amqp:internal-error';

/**
 * A peer attempted to work with a remote entity that does not exist.
 */
export const NOT_FOUND = 'amqp:not-found';

/**
 * A peer attempted to work with a remote entity to which it has no access due
 * to security settings.
 */
export const UNAUTHORIZED_ACCESS = 'amqp:unauthorized-access';

/**
 * Data could not be decoded.
 */
export const DECODE_ERROR = 'amqp:decode-error';

/**
 * A peer exceeded its resource allocation.
 */
export const RESOURCE_LIMIT_EXCEEDED = 'amqp:resource-limit-exceeded';

/**
 * The peer tried to use a frame in a manner that is inconsistent with the
 * semantics defined in the specification.
 */
export const NOT_ALLOWED = 'amqp:not-allowed';

/**
 * An invalid field was passed in a frame body, and the operation could not
 * proceed.
 */
export const INVALID_FIELD = 'amqp:invalid-field';

/**
 * The peer tried to use functionality that is not implemented in its partner.
 */
export const NOT_IMPLEMENTED = 'amqp:not-implemented';

/**
 * The client attempted to work with a server entity to which it has no access
 * because another client is working with it.
 */
export const RESOURCE_LOCKED = 'amqp:resource-locked';

/**
 * The client made a request that was not allowed because some precondition
 * failed.
 */
export const PRECONDITION_FAILED = 'amqp:precondition-failed';

/**
 * A server entity the client is working with has been deleted.
 */
export const RESOURCE_DELETED = 'amqp:resource-deleted';

/**
 * The peer sent a frame that is not permitted in the current state of the
 * Session.
 */
export const ILLEGAL_STATE = 'amqp:illegal-state';

/**
 * The peer cannot send a frame because the smallest encoding of the
 * performative with the currently valid values would be too large to fit
 * within a frame of the agreed maximum frame size.
 */
export const FRAME_SIZE_TOO_SMALL = 'amqp:frame-size-too-small';
