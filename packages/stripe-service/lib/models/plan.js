import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import camelizeKeys from '@datawallet/common/utils/camelize-keys';
import {postgresSchema as schema} from '../config';

const TABLE = `${schema}plans`;

function fromRow(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    amount: row.amount,
    amountDecimal: row.amount_decimal,
    interval: row.interval,
    intervalCount: row.interval_count,
    nickname: row.nickname,
    createdAt: row.created_at,
    metadata: row.metadata,
  };
}

const fromStripe = s => ({
  ...camelizeKeys(s),
  createdAt: new Date(s.created * 1000),
});

async function getOne(id, query = defaultQuery) {
  const result = await query(
    `
    SELECT * FROM ${TABLE}
    WHERE id = $1
    LIMIT 1
  `,
    [id],
  );

  return fromRow(result.rows[0]);
}

async function create(
  {
    id,
    amount,
    amountDecimal,
    interval,
    intervalCount,
    nickname,
    createdAt,
    metadata,
  },
  query = defaultQuery,
) {
  const result = await query(
    `
    INSERT INTO ${TABLE}
             (id, amount, amount_decimal, interval, interval_count, nickname, created_at, metadata)
      VALUES ($1, $2    , $3,             $4,       $5,             $6,       $7,         $8)
      ON CONFLICT (id)
        DO UPDATE SET
          amount = $2,
          amount_decimal = $3,
          interval = $4,
          interval_count = $5,
          nickname = $6,
          created_at = $7,
          metadata = $8
     RETURNING *`,
    [
      id,
      amount,
      amountDecimal,
      interval,
      intervalCount,
      nickname,
      createdAt,
      metadata,
    ],
  );

  return fromRow(result.rows[0]);
}

async function update(
  {
    id,
    amount,
    amountDecimal,
    interval,
    intervalCount,
    nickname,
    createdAt,
    metadata,
  },
  query = defaultQuery,
) {
  const result = await query(
    `   UPDATE ${TABLE}
           SET amount = $2,
               amount_decimal = $3,
               interval = $4,
               interval_count = $5,
               nickname = $6,
               created_at = $7,
               metadata = $8
         WHERE id = $1
     RETURNING *`,
    [
      id,
      amount,
      amountDecimal,
      interval,
      intervalCount,
      nickname,
      createdAt,
      metadata,
    ],
  );

  return fromRow(result.rows[0]);
}

async function del({id}, query = defaultQuery) {
  await query(`DELETE FROM ${TABLE} WHERE id = $1`, [id]);
}

async function getAll(query = defaultQuery) {
  const result = await query(`SELECT * FROM ${TABLE} LIMIT 100;`);
  return result.rows.map(fromRow);
}

const Plan = {fromRow, fromStripe, create, update, del, getAll, getOne};

export default Plan;
