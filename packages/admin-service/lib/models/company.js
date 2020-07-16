import {BANNER_LOCATIONS} from '@datawallet/constants/ccpa';
import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import DEFAULT_PERSONALIZATION from '@datawallet/common/shared/default-company-data';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: string
 * name: string
 * settings: {[x: string]: any}
 * personalization: {[x: string]: any}
 * createdAt: Date
 * integrationsActive: bool
 * checklistState: {[x: string: bool]}
 * customSubdomain: string
 * }} Company
 * @returns {Company}
 * */
const company = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    settings: row.settings,
    personalization: row.personalization,
    createdAt: row.created_at,
    integrationsActive: row.integrations_active,
    checklistState: row.checklist_state,
    customSubdomain: row.custom_subdomain,
  };
};

export async function findById(id) {
  try {
    const result = await query(
      `
      SELECT * FROM ${postgresSchema}companies WHERE id = $1
      LIMIT 1
    `,
      [id],
    );
    return company(result.rows[0]);
  } catch (e) {
    console.log(e); // eslint-disable-line no-console
    return null;
  }
}

export async function findByUserId(userId) {
  const result = await query(
    `
    SELECT c.* FROM ${postgresSchema}companies c
    INNER JOIN ${postgresSchema}users u
            ON u.company_id = c.id
    WHERE u.id = $1
    LIMIT 1
  `,
    [userId],
  );

  return company(result.rows[0]);
}

export async function findCompanyIdByCustomSubdomain(customSubdomain) {
  const result = await query(
    `
    SELECT id FROM ${postgresSchema}companies
    WHERE custom_subdomain = $1
  `,
    [customSubdomain],
  );

  return company(result.rows[0]);
}

export async function countUsersById(companyId) {
  const result = await query(
    `
    SELECT COUNT(u.*) FROM ${postgresSchema}companies c
    INNER JOIN ${postgresSchema}users u
    ON u.company_id = c.id
    WHERE c.id = $1
  `,
    [companyId],
  );

  return Number(result.rows[0].count);
}

export async function updatePersonalization(companyId, json, sql = query) {
  const result = await sql(
    `
    UPDATE ${postgresSchema}companies
    SET personalization = $2
    WHERE id = $1
    RETURNING *
  `,
    [companyId, json],
  );
  return company(result.rows[0]);
}

export async function updateSettings(companyId, json, sql = query) {
  const result = await sql(
    `
    UPDATE ${postgresSchema}companies
    SET settings = $2
    WHERE id = $1
    RETURNING *
  `,
    [companyId, json],
  );
  return company(result.rows[0]);
}

export async function updateChecklistState(companyId, checklistState) {
  const result = await query(
    `
    UPDATE ${postgresSchema}companies
    SET checklist_state = $2
    WHERE id = $1
    RETURNING *
  `,
    [companyId, checklistState],
  );
  return company(result.rows[0]);
}

export async function updateCustomSubdomain(companyId, customSubdomain) {
  const result = await query(
    `
    UPDATE ${postgresSchema}companies
    SET custom_subdomain = $2
    WHERE id = $1
    RETURNING *
  `,
    [companyId, customSubdomain],
  );
  return company(result.rows[0]);
}

async function updateWithDefaults(newCompany, sql) {
  const defaultSettings = {
    id: newCompany.id,
    name: newCompany.name,
    sendEmailsToUsers: true,
    bannerLocation: BANNER_LOCATIONS.WORLDWIDE,
    doNotSellDisabled: false,
    rectifyEnabled: false,
  };
  await updateSettings(newCompany.id, defaultSettings, sql);
  return updatePersonalization(newCompany.id, DEFAULT_PERSONALIZATION, sql);
}

export async function createCompany({name}, sql) {
  if (!sql) {
    throw new Error('Must be wrapped in a withTransaction block!');
  }

  const insertResult = await sql(
    `
      INSERT INTO ${postgresSchema}companies
      (name) VALUES ($1)
      RETURNING *`,
    [name],
  );
  const inserted = company(insertResult.rows[0]);
  return updateWithDefaults(inserted, sql);
}

export async function createCompanyWithId({id, name}) {
  return withTransaction(async sql => {
    const insertResult = await sql(
      `INSERT INTO ${postgresSchema}companies
        (id, name) VALUES ($1, $2)
        RETURNING *`,
      [id, name],
    );
    const inserted = company(insertResult.rows[0]);
    return updateWithDefaults(inserted, sql);
  });
}

export async function setIntegrationsActive({id, integrationsActive}) {
  const result = await query(
    `UPDATE ${postgresSchema}companies
        SET integrations_active = $2
      WHERE id = $1`,
    [id, integrationsActive],
  );
  return company(result.rows[0]);
}
