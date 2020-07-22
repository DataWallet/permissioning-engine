import {query} from '@datawallet/common/node/postgres/query';
import {insert} from '@datawallet/common/node/postgres/insert';
import {
  STATUSES,
  ACTIONS,
  USE_CASE_ACTIONS,
} from '@datawallet/constants/cosmos';
import differenceInHours from 'date-fns/differenceInHours';
import differenceInDays from 'date-fns/differenceInDays';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 *  requestId: string,
 *  externalId: string,
 *  userId: string
 *  companyId: string
 *  correlationId: string
 *  action: string
 *  status: import('@datawallet/constants/cosmos').Status
 *  dataPointGroupIds?: string[]
 *  lookupData?: {[x: string]: object}
 *  metadata?: {[x: string]: string}
 *  createdAt: number
 *  updatedAt?: number
 *  error?: string
 *  txHash: string
 * }} CustomerRequest
 *
 * @returns {CustomerRequest}
 */
const customerRequest = row => {
  if (!row) {
    return null;
  }

  return {
    requestId: row.request_id,
    externalId: row.external_id,
    userId: row.user_id,
    companyId: row.company_id,
    correlationId: row.correlation_id,
    action: row.action,
    status: row.status,
    dataPointGroupIds: row.data_point_group_ids,
    lookupData: row.lookup_data,
    metadata: row.metadata,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    dueDate: row.due_date,
    error: row.error,
    txHash: row.tx_hash,
  };
};

/**
 *
 * @typedef {{
 *  userId: string,
 *  companyId: string,
 *  correlationId: string,
 *  useCaseId?: string,
 *  optIn?: boolean,
 *  metadata?: {[x: string]: string},
 *  createdAt: number,
 *  updatedAt?: number,
 *  error?: string,
 *  txHash: string
 * }} CustomerChoice
 *
 * @returns {CustomerChoice}
 */
const customerChoice = row => {
  if (!row) {
    return null;
  }

  return {
    userId: row.user_id,
    companyId: row.company_id,
    correlationId: row.correlation_id,
    useCaseId: row.use_case_id,
    optIn: row.opt_in,
    metadata: row.metadata,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    error: row.error,
    txHash: row.tx_hash,
  };
};

function getUpdateAtWhere(filters, inoutValues) {
  // filter by an `updated_at` interval
  // valid for both requests and permission changes
  let updatedAtWhere = '';
  if (filters && filters.startDate && filters.endDate) {
    const startDate = new Date(filters.startDate);
    const endDate = new Date(filters.endDate);
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(24, 0, 0, 0);

    inoutValues.push(startDate, endDate);
    updatedAtWhere = `
      AND updated_at BETWEEN $${inoutValues.length - 1} AND $${
      inoutValues.length
    }
    `;
  }

  return updatedAtWhere;
}

function getDueInWhere(filters) {
  // filter by a `created` interval
  // only valid for requests
  let dueInWhere = '';
  if (filters && filters.dueIn) {
    if (filters.dueIn === 'overdue') {
      dueInWhere = `<= NOW()`;
    } else if (filters.dueIn === 'today') {
      dueInWhere = `BETWEEN (NOW() + INTERVAL '1 days') AND NOW()`;
    } else if (filters.dueIn === '5days') {
      dueInWhere = `BETWEEN (NOW() + INTERVAL '5 days') AND NOW()`;
    } else if (filters.dueIn === '10days') {
      dueInWhere = `BETWEEN (NOW() + INTERVAL '10 days') AND NOW()`;
    }
    dueInWhere = dueInWhere && `AND due_date ${dueInWhere}`;
  }

  return dueInWhere;
}

function getUserIdWhere(userId, inoutValues) {
  // filter by an optional `user_id`
  // valid for both requests and permission changes
  let userIdWhere = '';
  if (userId) {
    inoutValues.push(userId);
    userIdWhere = `AND user_id = ${inoutValues.length}`;
  }

  return userIdWhere;
}

function getRequestTypeWhere(filters) {
  let typeWhere = '';

  const typeFilters = filters && filters.types && filters.types.split(',');
  const types = filters && filters.types && [];
  if (types) {
    Object.values(ACTIONS)
      .filter(type => typeFilters.includes(type))
      .forEach(type => {
        types.push(`'${type}'`);
      });

    if (types.length) {
      typeWhere = `AND r.action IN (${types.join(', ')})`;
    } else {
      typeWhere = `AND r.action IS NULL`;
    }
  }

  return typeWhere;
}

function getOptInWhere(filters) {
  let optInWhere = '';
  const typeFilters =
    (filters && filters.types && filters.types.split(',')) || [];
  const statusFilters =
    (filters && filters.statuses && filters.statuses.split(',')) || [];

  const shouldFilterOutPermissions =
    (statusFilters && statusFilters.length && !statusFilters.includes('ok')) ||
    filters.dueIn;

  if (shouldFilterOutPermissions) {
    // declined doesn't make sense for use-cases AFAIK
    // hackily filters all use-cases!
    optInWhere = 'NULL';
  } else if (
    typeFilters.includes(USE_CASE_ACTIONS.OPT_OUT) &&
    !typeFilters.includes(USE_CASE_ACTIONS.OPT_IN)
  ) {
    optInWhere = 'FALSE';
  } else if (
    typeFilters.includes(USE_CASE_ACTIONS.OPT_IN) &&
    !typeFilters.includes(USE_CASE_ACTIONS.OPT_OUT)
  ) {
    optInWhere = 'TRUE';
  } else if (
    typeFilters.length &&
    !typeFilters.includes(USE_CASE_ACTIONS.OPT_IN) &&
    !typeFilters.includes(USE_CASE_ACTIONS.OPT_OUT)
  ) {
    optInWhere = 'NULL';
  }

  return optInWhere && `AND opt_in = ${optInWhere}`;
}

function getStatusWhere(filters) {
  const statusFilters =
    (filters && filters.statuses && filters.statuses.split(',')) || [];
  const statuses = [];

  if (statusFilters.includes('ok')) {
    statuses.push(
      ...[
        STATUSES.DATA_FOUND,
        STATUSES.DOWNLOAD_READY,
        STATUSES.NO_DATA_FOUND,
        STATUSES.DELETED,
        STATUSES.ACKNOWLEDGED,
      ].map(status => `status = '${status}'`),
    );
  }
  if (statusFilters.includes('pending')) {
    statuses.push(...[STATUSES.PENDING].map(status => `status = '${status}'`));
  }
  if (statusFilters.includes('declined')) {
    statuses.push(...[STATUSES.ERROR].map(status => `status = '${status}'`));
  }

  return statuses.length ? `AND (${statuses.join(' OR ')})` : '';
}

export async function getUserActivity({
  companyId,
  userId,
  limit = 100,
  page = 0,
  sort = 'updated_at ASC',
  filters,
}) {
  const values = [companyId];

  const updatedAtWhere = getUpdateAtWhere(filters, values);
  const dueInWhere = getDueInWhere(filters);
  const userIdWhere = getUserIdWhere(userId, values);
  const requestTypeWhere = getRequestTypeWhere(filters);
  const optInWhere = getOptInWhere(filters);
  const statusWhere = getStatusWhere(filters);

  let queryString = `
    SELECT
      c.correlation_id,
      c.user_id,
      c.company_id,
      c.created_at,
      c.updated_at,
      c.error,
      c.metadata,
      NULL as status,
      NULL as action,
      NULL as data_point_group_ids,
      NULL as lookup_data,
      NULL as request_id,
      NULL as external_id,
      NULL as due_date,
      c.use_case_id,
      c.opt_in,
      c.tx_hash
      FROM ${postgresSchema}customer_choices c
      WHERE c.company_id = $1
      ${userIdWhere}
      ${updatedAtWhere}
      ${optInWhere}
    UNION ALL
      SELECT
      r.correlation_id,
      r.user_id,
      r.company_id,
      r.created_at,
      r.updated_at,
      r.error,
      r.metadata,
      r.status,
      r.action,
      r.data_point_group_ids,
      r.lookup_data,
      r.request_id,
      r.external_id,
      r.due_date,
      NULL as use_case_id,
      NULL as opt_in,
      r.tx_hash
      FROM ${postgresSchema}customer_requests r
      WHERE r.company_id = $1
      ${userIdWhere}
      ${updatedAtWhere}
      ${dueInWhere}
      ${requestTypeWhere}
      ${statusWhere}
  `;

  queryString += `
    ORDER BY ${sort}
  `;

  queryString += `
    LIMIT $${values.length + 1}`;
  values.push(limit);
  queryString += `
    OFFSET $${values.length + 1}`;
  values.push(limit * page);

  const result = await query(queryString, values);
  return result.rows.map(row =>
    row.use_case_id ? customerChoice(row) : customerRequest(row),
  );
}

export async function getTotalForFilters({companyId, filters, userId}) {
  const values = [companyId];

  const updatedAtWhere = getUpdateAtWhere(filters, values);
  const dueInWhere = getDueInWhere(filters);
  const userIdWhere = getUserIdWhere(userId, values);
  const requestTypeWhere = getRequestTypeWhere(filters);
  const optInWhere = getOptInWhere(filters);
  const statusWhere = getStatusWhere(filters);

  const queryString = `
    SELECT COUNT(c.correlation_id)
      FROM ${postgresSchema}customer_choices c
      WHERE c.company_id = $1
      ${userIdWhere}
      ${updatedAtWhere}
      ${optInWhere}
    UNION ALL
      SELECT COUNT(r.correlation_id)
      FROM ${postgresSchema}customer_requests r
      WHERE r.company_id = $1
      ${userIdWhere}
      ${updatedAtWhere}
      ${dueInWhere}
      ${requestTypeWhere}
      ${statusWhere}
  `;

  const result = await query(queryString, values);
  return result.rows.map(({count}) => +count).reduce((sum, x) => sum + x, 0);
}

/**
 * @param {{
 *  origin: string,
 *  requestId: string,
 *  userId: string,
 *  companyId: string,
 *  correlationId: string,
 *  action: string,
 *  dataPointGroupIds?: string[],
 *  lookupData?: {[x: string]: object},
 *  email?: string,
 *  metadata?: {[x: string]: string},
 *  txHash: string,
 *  createdAt?: Date
 *  updatedAt?: Date
 *  dueDate: Date
 *  status?: import('@datawallet/constants/cosmos').Status
 * }} options
 */
export async function createRequest({
  origin,
  requestId,
  userId,
  companyId,
  correlationId,
  action,
  dataPointGroupIds,
  lookupData,
  email,
  metadata = {},
  txHash,
  createdAt,
  updatedAt,
  status = STATUSES.PENDING,
  dueDate,
}) {
  const date = new Date();
  const {queryString, values} = insert(`${postgresSchema}customer_requests`, {
    origin,
    requestId,
    userId,
    companyId,
    correlationId,
    action,
    dataPointGroupIds,
    lookupData,
    email,
    metadata,
    status,
    createdAt: createdAt || date,
    updatedAt: updatedAt || date,
    dueDate,
    txHash,
  });
  const result = await query(queryString, values);
  return customerRequest(result.rows[0]);
}

/**
 * @param {{
 *  userId: string,
 *  companyId: string,
 *  correlationId: string,
 *  choosableId: string,
 *  choosableType: string,
 *  optIn: boolean,
 *  metadata?: {[x: string]: string},
 *  txHash: string
 * }} options
 */
export async function createChoice({
  userId,
  companyId,
  correlationId,
  choosableId,
  choosableType,
  optIn,
  metadata = {},
  txHash,
}) {
  const date = new Date();
  const {queryString, values} = insert(`${postgresSchema}customer_choices`, {
    userId,
    companyId,
    correlationId,
    useCaseId: choosableId,
    optIn,
    metadata: {
      ...metadata,
      type: choosableType,
    },
    txHash,
    createdAt: date,
    updatedAt: date,
  });

  const result = await query(queryString, values);
  return customerChoice(result.rows[0]);
}

/**
 * @param {{
 *  correlationId: string,
 *  metadata?: {[x: string]: string},
 *  error?: string
 * }} options
 */
export async function updateChoice({correlationId, error, metadata}) {
  await query(
    `UPDATE ${postgresSchema}customer_choices
    SET updated_at = $1, error = $2, metadata = $3
    WHERE correlation_id = $4`,
    [new Date(), error, metadata, correlationId],
  );
}

/**
 * @param {{
 *  correlationId: string,
 *  status?: import('@datawallet/constants/cosmos').Status
 *  metadata?: {[x: string]: string}
 *  error?: string
 *  externalId?: string
 *  updatedAt?: Date
 *  dueDate?: Date
 * }} options
 */
export async function updateRequest({
  correlationId,
  status,
  error,
  metadata,
  externalId,
  dueDate,
  updatedAt = new Date(),
}) {
  const values = [updatedAt];
  let sql = `
    UPDATE ${postgresSchema}customer_requests
      SET updated_at = $1
  `;
  if (status) {
    values.push(status);
    sql += `, status = $${values.length}`;
  }
  if (error) {
    values.push(error);
    sql += `, error = $${values.length}`;
  }
  if (metadata) {
    values.push(metadata);
    sql += `, metadata = $${values.length}`;
  }
  if (externalId) {
    values.push(externalId);
    sql += `, external_id = $${values.length}`;
  }
  if (dueDate) {
    values.push(dueDate);
    sql += `, due_date = $${values.length}`;
  }
  values.push(correlationId);
  sql += `
    WHERE correlation_id = $${values.length}
  `;

  await query(sql, values);
}
export async function getOpenRequests({companyId}) {
  const result = await query(
    `SELECT days_until_due, COUNT(days_until_due)
    FROM
      (SELECT DATE_PART(
        'day', due_date - NOW()
      ) as days_until_due FROM ${postgresSchema}customer_requests
        WHERE company_id = $1
        AND status = '${STATUSES.PENDING}'
      ) as agg
    GROUP BY agg.days_until_due
    ORDER BY agg.days_until_due`,
    [companyId],
  );
  return result.rows.map(r => ({
    daysUntilDue: Number(r.days_until_due),
    count: Number(r.count),
  }));
}

export async function getAverageResolutionTime({companyId}) {
  const result = await query(
    `SELECT AVG(DATE_PART('days', updated_at - created_at)) as days_to_complete
      FROM ${postgresSchema}customer_requests
        WHERE company_id = $1
        AND status != '${STATUSES.PENDING}'
        AND updated_at IS NOT NULL
        AND created_at >= NOW() - INTERVAL '1 month'
  `,
    [companyId],
  );

  return result.rows[0].days_to_complete;
}

export async function getIncomingRequestsTimeline({
  companyId,
  from,
  resolvedOnly = false,
}) {
  const params = [companyId];
  if (from) {
    params.push(from);
  }

  const now = Date.now();
  let truncateAt;
  if (differenceInDays(now, from) <= 1) {
    if (differenceInHours(now, from) <= 1) {
      truncateAt = 'minute';
    } else {
      truncateAt = 'hour';
    }
  } else {
    truncateAt = 'day';
  }

  const result = await query(
    `
    SELECT
      date_trunc('${truncateAt}', created_at) as created_at_trunc,
      COUNT(date_trunc('${truncateAt}', created_at)),
      action
    FROM ${postgresSchema}customer_requests
    WHERE company_id = $1
      ${resolvedOnly ? `AND status != '${STATUSES.PENDING}'` : ''}
      ${from ? `AND created_at >= $2` : ''}
    GROUP BY created_at_trunc, action
    ORDER BY created_at_trunc
    `,
    params,
  );
  return result.rows.map(r => ({
    createdAt: r.created_at_trunc,
    count: Number(r.count),
    type: r.action,
  }));
}

export async function getResolvedRequestsTimeline({companyId, from}) {
  return getIncomingRequestsTimeline({companyId, from, resolvedOnly: true});
}
