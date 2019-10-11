/**
 * @typedef {'pending'|'no-data-found'|'data-found'|'download-ready'|'deleted'} Status
 * @type {{
 * PENDING: 'pending'
 * NO_DATA_FOUND: 'no-data-found'
 * DATA_FOUND: 'data-found'
 * DOWNLOAD_READY: 'download-ready'
 * DELETED: 'deleted'
 * }} STATUSES
 */
export const STATUSES = {
  PENDING: 'pending',
  NO_DATA_FOUND: 'no-data-found',
  DATA_FOUND: 'data-found',
  DOWNLOAD_READY: 'download-ready',
  DELETED: 'deleted',
};

/**
 * @typedef {'download'|'delete'|'lookup'} Action
 * @type {{
 * DELETE: 'delete'
 * DOWNLOAD: 'download'
 * LOOKUP: 'lookup'
 * }} ACTIONS
 */
export const ACTIONS = {
  DELETE: 'delete',
  DOWNLOAD: 'download',
  LOOKUP: 'lookup',
};

export const ACTION_NOUNS = {
  [ACTIONS.DELETE]: 'deletion',
  [ACTIONS.DOWNLOAD]: 'download',
  [ACTIONS.LOOKUP]: 'lookup',
};

export const DUMMY_USER = {
  id: 'jsmith',
  email: 'jsmith@datawallet.com',
  phone: '+4915730707207',
  idToken:
    'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkYXZlIiwiZW1haWwiOiJkYXZlQGFuZ2Vscy5jb20iLCJwaG9uZSI6Iis0OTE1NzMwNzA3MjA3IiwiaXNzIjoiMDAwMDAwMDAtMDAwMC0wMDAwLTAwMDAtMDAwMDAwMDAwMDAwIiwiaWF0IjoxNTcwNzg5MTYwfQ.KfjUCd9R7w85elk6MLNQaohQKQ4scyPKDRi5-XOXqGuqNzExKxlZsXirVJxb2vapd_IGHDSosqGZZXdQwwKIArAV1YhsdXCNNjWSt9Z6hKVy1WruGd-QmCrycOUxSTvh2KVvUB-KERzPqkgt3xIWQ12ZXncsykVCxBhACX60xBujuu0JwhGgYWMb55vfWEWibjXS9Qp6g4ohqw6NoRlzUMZRLMmVwUfbtzxeTulBMVImKKom6XiwEzLVRHHY9MVmZc8cC7GLYfvB7qKSjUz8NzJwidhRR7VkcnH0ZUqCXNTE9Wh8DlE8vAnch_mTa3WPhDMgXI8JO4sLmRB5yNTw7uD6SWKqv6n8IzAVZ-zw2zdfXo0KccYI_tj_Od3IjkSGwnpOU0BuPTT71bCQDSbp4vFVD_AmaDYVzxxnt8xNWZbS8pCuYhNNizUCLV5-DeC6ZE76WCF2gUXHT_6mUyLeHhaFRJPsUN0YOgdRk1ObFqhRsjXh9OTH2yUaLnSRcNgh-soQ9D-hK7Egggqo34h1TkI7uzHIJLQKEIy0Yo7GPTELzB69xt45YMKNfDt0Itq6a499W7yZlLneSiUcCe4FEBkI_GWHDTar0Um-GjXAMmrNuwtY7Hur-97MdbX-gYwa4rDJVN4AQfjOPzTjlSQC5uSZugpi3KiD0sDpBZo4TNc',
};

/**
 * @typedef {'mined'|'error'} TransactionStatus
 */
export const TRANSACTION_STATUS = {
  MINED: 'mined',
  ERROR: 'error',
};
