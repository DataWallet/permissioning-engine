import {promises as fs} from 'fs';
import * as path from 'path';
import test from 'ava';
import {v4 as uuid} from 'uuid';
import * as R from 'ramda';
import migrate from '@datawallet/common/node/postgres/migrations';
import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import {postgresSchema} from '../../../../lib/config';
import handlePublishedDraftSuccess from '../../../../lib/services/use-cases/handlers/published-draft-success';
import * as category from '../../../../lib/services/use-cases/models/category';
import * as company from '../../../../lib/services/use-cases/models/company';
import * as choice from '../../../../lib/services/choices/models/choice';
import * as useCase from '../../../../lib/services/use-cases/models/use-case';
import * as user from '../../../../lib/services/user/models/user';

test('choices by category', async t => {
  try {
    await migrate(
      postgresSchema,
      path.resolve(path.join(process.cwd(), 'lib', 'database', 'migrations')),
    );
  } catch (e) {
    t.log('skipping migration');
  }

  const companyId1 = uuid();
  const companyId2 = uuid();

  const user1Company1Id = uuid();
  const user2Company1Id = uuid();
  const user1Company2Id = uuid();

  const draft1Company1 = JSON.parse(
    await fs.readFile('../../scripts/demo-data/draft.json'),
  );

  const draft1Company2 = JSON.parse(
    await fs.readFile('../../scripts/demo-data/draft-alt.json'),
  );

  await company.createIfNotExists(companyId1);
  await company.createIfNotExists(companyId2);

  await handlePublishedDraftSuccess(
    PublishedDraftSuccess.serialize({
      draft: {
        ...draft1Company1,
        companyId: companyId1,
        draftId: '0',
        userId: '',
      },
      txDetails: {
        hash: 'hello',
      },
    }),
    {
      accept: () => t.log('accepted'),
      reject: () => t.fail('rejected'),
    },
    {log: {error: t.log}},
  );

  await handlePublishedDraftSuccess(
    PublishedDraftSuccess.serialize({
      draft: {
        ...draft1Company2,
        companyId: companyId2,
        draftId: '0',
        userId: '',
      },
      txDetails: {
        hash: 'hello',
      },
    }),
    {
      accept: () => t.log('accepted'),
      reject: () => t.fail('rejected'),
    },
    {log: {error: t.log}},
  );

  await Promise.all([
    user.createIfNotExists({userId: user1Company1Id}),
    user.createIfNotExists({userId: user2Company1Id}),
    user.createIfNotExists({userId: user1Company2Id}),
  ]);

  const categoriesDraft1Company1 = await category.getAll(companyId1);
  t.is(categoriesDraft1Company1.length, draft1Company1.categories.length);

  const categoriesDraft1Company2 = await category.getAll(companyId2);
  t.is(categoriesDraft1Company2.length, draft1Company2.categories.length);

  let useCasesCompany1User1 = R.flatten(
    await Promise.all(
      categoriesDraft1Company1.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user1Company1Id),
      ),
    ),
  );

  t.is(useCasesCompany1User1.length, draft1Company1.useCases.length);
  t.is(
    useCasesCompany1User1.every(({isOptedIn}) => isOptedIn === null),
    true,
  );

  let useCasesCompany1User2 = R.flatten(
    await Promise.all(
      categoriesDraft1Company1.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user2Company1Id),
      ),
    ),
  );

  t.is(useCasesCompany1User2.length, draft1Company1.useCases.length);
  t.is(
    useCasesCompany1User2.every(({isOptedIn}) => isOptedIn === null),
    true,
  );

  t.deepEqual(useCasesCompany1User1, useCasesCompany1User2);

  let useCasesCompany2User1 = R.flatten(
    await Promise.all(
      categoriesDraft1Company2.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user1Company2Id),
      ),
    ),
  );

  t.is(useCasesCompany2User1.length, draft1Company2.useCases.length);
  t.is(
    useCasesCompany2User1.every(({isOptedIn}) => isOptedIn === null),
    true,
  );

  t.notDeepEqual(useCasesCompany1User1, useCasesCompany2User1);

  await choice.createManyUseCase({
    userId: user1Company1Id,
    companyId: companyId1,
    useCases: useCasesCompany1User1,
    isOptedIn: true,
  });

  useCasesCompany1User1 = R.flatten(
    await Promise.all(
      categoriesDraft1Company1.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user1Company1Id),
      ),
    ),
  );

  t.is(useCasesCompany1User1.length, draft1Company1.useCases.length);
  t.is(
    useCasesCompany1User1.every(({isOptedIn}) => isOptedIn === true),
    true,
  );

  useCasesCompany1User2 = R.flatten(
    await Promise.all(
      categoriesDraft1Company1.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user2Company1Id),
      ),
    ),
  );

  t.is(useCasesCompany1User2.length, draft1Company1.useCases.length);
  t.is(
    useCasesCompany1User2.every(({isOptedIn}) => isOptedIn === null),
    true,
  );

  useCasesCompany2User1 = R.flatten(
    await Promise.all(
      categoriesDraft1Company2.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user1Company2Id),
      ),
    ),
  );

  t.is(useCasesCompany2User1.length, draft1Company2.useCases.length);
  t.is(
    useCasesCompany2User1.every(({isOptedIn}) => isOptedIn === null),
    true,
  );

  await choice.createManyUseCase({
    userId: user2Company1Id,
    companyId: companyId1,
    useCases: useCasesCompany1User2,
    isOptedIn: false,
  });

  useCasesCompany1User1 = R.flatten(
    await Promise.all(
      categoriesDraft1Company1.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user1Company1Id),
      ),
    ),
  );

  t.is(useCasesCompany1User1.length, draft1Company1.useCases.length);
  t.is(
    useCasesCompany1User1.every(({isOptedIn}) => isOptedIn === true),
    true,
  );

  useCasesCompany1User2 = R.flatten(
    await Promise.all(
      categoriesDraft1Company1.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user2Company1Id),
      ),
    ),
  );

  t.is(useCasesCompany1User2.length, draft1Company1.useCases.length);
  t.is(
    useCasesCompany1User2.every(({isOptedIn}) => isOptedIn === false),
    true,
  );

  useCasesCompany2User1 = R.flatten(
    await Promise.all(
      categoriesDraft1Company2.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user1Company2Id),
      ),
    ),
  );

  t.is(useCasesCompany2User1.length, draft1Company2.useCases.length);
  t.is(
    useCasesCompany2User1.every(({isOptedIn}) => isOptedIn === null),
    true,
  );

  await choice.createManyUseCase({
    userId: user1Company2Id,
    companyId: companyId2,
    useCases: useCasesCompany2User1,
    isOptedIn: true,
  });

  useCasesCompany1User1 = R.flatten(
    await Promise.all(
      categoriesDraft1Company1.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user1Company1Id),
      ),
    ),
  );

  t.is(useCasesCompany1User1.length, draft1Company1.useCases.length);
  t.is(
    useCasesCompany1User1.every(({isOptedIn}) => isOptedIn === true),
    true,
  );

  useCasesCompany1User2 = R.flatten(
    await Promise.all(
      categoriesDraft1Company1.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user2Company1Id),
      ),
    ),
  );

  t.is(useCasesCompany1User2.length, draft1Company1.useCases.length);
  t.is(
    useCasesCompany1User2.every(({isOptedIn}) => isOptedIn === false),
    true,
  );

  useCasesCompany2User1 = R.flatten(
    await Promise.all(
      categoriesDraft1Company2.map(({id: categoryId}) =>
        useCase.getByCategoryId(categoryId, user1Company2Id),
      ),
    ),
  );

  t.is(useCasesCompany2User1.length, draft1Company2.useCases.length);
  t.is(
    useCasesCompany2User1.every(({isOptedIn}) => isOptedIn === true),
    true,
  );
});
