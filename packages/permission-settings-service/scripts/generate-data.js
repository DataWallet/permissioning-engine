/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
/* eslint-disable import/no-extraneous-dependencies */
import * as fs from 'fs';
import * as R from 'ramda';
import * as faker from 'faker';
import cliProgress from 'cli-progress';
import {v4 as uuid} from 'uuid';

const NUM_COMPANIES = 1;
const NUM_VERSIONS_PER_COMPANY = 100;
const NUM_CATEGORIES_PER_VERSION = 10;
const NUM_USE_CASES_PER_VERSION = 50;
const NUM_DATA_POINT_GROUPS_PER_VERSION = 20;
const NUM_DATA_SOURCES_PER_VERSION = 5;
const NUM_USERS_PER_COMPANY = 100;
const NUM_CHOICES_PER_USER = 100;

const REGEX_TO_ERASE = /'/g;

const out = fs.createWriteStream(`data-${new Date().toISOString()}.sql`);

const progressBar = new cliProgress.SingleBar(
  {etaBuffer: 10000},
  cliProgress.Presets.shades_classic,
);

const generateIds = numIds => R.map(() => uuid())(R.range(0, numIds));

const randomBool = () => Math.random() > 0.5;

const randomArrayElement = items =>
  items[Math.floor(Math.random() * items.length)];

const write = str => {
  // return new Promise((resolve) => {
  //   out.write(str, resolve)
  // })
  return new Promise(resolve => {
    if (!out.write(str, resolve)) {
      out.once('drain', resolve);
    } else {
      process.nextTick(resolve);
    }
  });
};

async function generateCompany() {
  const companyId = '00000000-0000-0000-0000-000000000000';
  await write(`INSERT INTO companies(id) VALUES('${companyId}');\n`);
  progressBar.increment();

  const useCasePublicIds = generateIds(NUM_USE_CASES_PER_VERSION);

  const versionIds = generateIds(NUM_VERSIONS_PER_COMPANY);

  for (const versionId of versionIds) {
    await write(
      `INSERT INTO versions(id, company_id) VALUES('${versionId}', '${companyId}');\n`,
    );
    progressBar.increment();

    const categoryIds = generateIds(NUM_CATEGORIES_PER_VERSION);
    for (let i = 0; i < categoryIds.length; i += 1) {
      const categoryId = categoryIds[i];

      const publicId = uuid();
      const name = faker.company.bs().replace(REGEX_TO_ERASE, '');
      const description = faker.random.words().replace(REGEX_TO_ERASE, '');
      const displayOrder = i;
      await write(
        `INSERT INTO use_case_categories VALUES('${categoryId}', '${publicId}', '${versionId}', '${name}', '${description}', '${displayOrder}');\n`,
      );
      progressBar.increment();
    }

    const dataSourceIds = generateIds(NUM_DATA_SOURCES_PER_VERSION);
    for (let i = 0; i < dataSourceIds.length; i += 1) {
      const dataSourceId = dataSourceIds[i];

      const publicId = uuid();
      const name = faker.company.companyName().replace(REGEX_TO_ERASE, '');
      const description = faker.random.words().replace(REGEX_TO_ERASE, '');
      const displayOrder = i;
      await write(
        `INSERT INTO data_sources VALUES('${dataSourceId}', '${publicId}', '${versionId}', '${name}', '${description}', '${displayOrder}');\n`,
      );
      progressBar.increment();
    }

    const dataPointGroupIds = generateIds(NUM_DATA_POINT_GROUPS_PER_VERSION);
    for (let i = 0; i < dataPointGroupIds.length; i += 1) {
      const dpgId = dataPointGroupIds[i];

      const publicId = uuid();
      const name = faker.commerce.productName().replace(REGEX_TO_ERASE, '');
      const description = faker.random.words().replace(REGEX_TO_ERASE, '');
      const displayOrder = i;
      await write(
        `INSERT INTO data_point_groups VALUES('${dpgId}', '${publicId}', '${versionId}', '${name}', '${description}', '${displayOrder}');\n`,
      );

      await write(
        `INSERT INTO data_point_groups_data_sources VALUES('${dpgId}', '${
          dataSourceIds[i % dataSourceIds.length]
        }');\n`,
      );
      progressBar.increment();
    }

    const useCaseIds = generateIds(NUM_USE_CASES_PER_VERSION);
    for (let i = 0; i < useCaseIds.length; i += 1) {
      const useCaseId = useCaseIds[i];

      const publicId = useCasePublicIds[i];
      const categoryId = categoryIds[i % categoryIds.length];
      const name = faker.company.catchPhrase().replace(REGEX_TO_ERASE, '');
      const shortDescription = faker.random.words().replace(REGEX_TO_ERASE, '');
      const longDescription = faker.lorem
        .sentences()
        .replace(REGEX_TO_ERASE, '');
      const defaultSetting = randomBool();
      const displayOrder = i;

      const fields = {
        id: useCaseId,
        public_id: publicId,
        version_id: versionId,
        category_id: categoryId,
        name: name,
        short_description: shortDescription,
        long_description: longDescription,
        default_setting: defaultSetting,
        display_order: displayOrder,
      };

      await write('INSERT INTO use_cases(');
      await write(Object.keys(fields).join(', '));
      await write(') VALUES(');
      await write(
        Object.values(fields)
          .map(s => `'${s}'`)
          .join(', '),
      );
      await write(');\n');

      const dataPointGroupId = dataPointGroupIds[i % dataPointGroupIds.length];

      await write(
        `INSERT INTO data_point_groups_use_cases VALUES('${dataPointGroupId}', '${useCaseId}');\n`,
      );
      progressBar.increment();
    }
  }

  const userIds = generateIds(NUM_USERS_PER_COMPANY);
  const userIdChunks = R.splitEvery(1000, userIds);

  for (let i = 0; i < userIdChunks.length; i += 1) {
    const chunk = userIdChunks[i];
    await write('INSERT INTO users(id) VALUES');
    await write(chunk.map(s => `('${s}')`).join(','));
    await write(';\n');
    progressBar.increment(chunk.length);
  }

  for (let i = 0; i < NUM_USERS_PER_COMPANY; i += 1) {
    const userId = userIds[i];

    await write('INSERT INTO choices(');
    await write(
      ['company_id', 'user_id', 'choosable_public_id', 'is_opted_in'].join(
        ', ',
      ),
    );
    await write(') VALUES');
    for (let j = 0; j < NUM_CHOICES_PER_USER; j += 1) {
      const fields = {
        company_id: `'${companyId}'`,
        user_id: `'${userId}'`,
        choosable_type_id: 'use_case',
        choosable_public_id: `'${randomArrayElement(useCasePublicIds)}'`,
        is_opted_in: randomBool(),
      };

      await write('(');
      await write(Object.values(fields).join(', '));
      await write(')');
      if (j < NUM_CHOICES_PER_USER - 1) {
        await write(',');
      }
      await write('\n');
      progressBar.increment();
    }
    await write(';\n');
  }
}

async function generateCompanies() {
  for (let i = 0; i < NUM_COMPANIES; i += 1) {
    const id = uuid();
    await generateCompany(id);
  }
}

async function main() {
  const totalNumberOfVersions = NUM_VERSIONS_PER_COMPANY * NUM_COMPANIES;
  const totalNumberOfUsers = NUM_COMPANIES * NUM_USERS_PER_COMPANY;

  const thingsToWrite =
    NUM_COMPANIES +
    totalNumberOfVersions +
    NUM_CATEGORIES_PER_VERSION * totalNumberOfVersions +
    NUM_USE_CASES_PER_VERSION * totalNumberOfVersions +
    NUM_DATA_POINT_GROUPS_PER_VERSION * totalNumberOfVersions +
    NUM_DATA_SOURCES_PER_VERSION +
    totalNumberOfVersions +
    totalNumberOfUsers +
    NUM_CHOICES_PER_USER * totalNumberOfUsers;

  progressBar.start(thingsToWrite);

  try {
    await write('SET search_path TO permission_settings;\n');
    await write('START TRANSACTION;\n');
    await generateCompanies();
    await write('COMMIT;\n');
    out.end('\n');
  } catch (e) {
    console.error(e);
  } finally {
    progressBar.stop();
  }
}

main();
