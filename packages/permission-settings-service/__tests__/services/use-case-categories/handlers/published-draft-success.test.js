import test from 'ava';
import * as R from 'ramda';
import * as sinon from 'sinon';
import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import {useCaseFactory} from '@datawallet/common/node/tests/factories';

import handleUpdateUseCaseCategories, {
  categoryIdsToUseCaseIdsMapping,
  categoriesById,
  mappingToCatogryDtos,
  storeDtos,
} from '../../../../lib/services/use-case-categories/handlers/published-draft-success';

const categoryFactory = id => ({
  id: `c${id}`,
  name: `Name ${id}`,
  description: `Description ${id}`,
  useCasesDisplayOrder: ['uc1', 'uc2'],
});
const categoriesFactory = num => R.map(categoryFactory, R.range(1, num + 1));

const categoryDtoFactory = id => ({
  id: `c${id}`,
  name: `Name ${id}`,
  description: `Description ${id}`,
});
const categoryDtosFactory = num =>
  R.map(categoryDtoFactory, R.range(1, num + 1));

test('categoryIdsToUseCaseIdsMapping', t => {
  const useCases = [
    {
      id: 'uc1',
      useCaseCategoryId: 'c1',
      dataPointGroups: [{id: 'dpg1', name: 'Name 1', description: 'desc'}],
    },
    {
      id: 'uc2',
      useCaseCategoryId: 'c1',
      dataPointGroups: [{id: 'dpg1', name: 'Name 1', description: 'desc'}],
    },
    {
      id: 'uc3',
      useCaseCategoryId: 'c2',
      dataPointGroups: [{id: 'dpg1', name: 'Name 1', description: 'desc'}],
    },
  ];

  const mapping = categoryIdsToUseCaseIdsMapping(useCases);

  t.deepEqual(mapping, {
    c1: ['uc1', 'uc2'],
    c2: ['uc3'],
  });
});

test('categoriesById', t => {
  const categories = categoriesFactory(3);
  const byId = categoriesById(categories);

  t.deepEqual(byId, {
    c1: categories[0],
    c2: categories[1],
    c3: categories[2],
  });
});

test('mappingToCatogryDtos', t => {
  const mapping = {
    c1: ['uc1', 'uc2'],
    c2: ['uc3'],
  };

  const byId = {
    c1: categoryFactory('1'),
    c2: categoryFactory('2'),
  };

  const dtos = mappingToCatogryDtos(mapping, byId);

  t.deepEqual(dtos, [
    {
      ...categoryFactory('1'),
      useCaseIds: ['uc1', 'uc2'],
    },
    {
      ...categoryFactory('2'),
      useCaseIds: ['uc3'],
    },
  ]);
});

test('storeDtos', async t => {
  const dtos = [
    {
      ...categoryDtoFactory('1'),
      useCaseIds: ['uc1', 'uc2'],
    },
    {
      ...categoryDtoFactory('2'),
      useCaseIds: ['uc3'],
    },
  ];

  const setCategory = sinon.stub().returns(Promise.resolve());

  await storeDtos(dtos, setCategory);

  t.true(setCategory.called);

  const calls = setCategory.getCalls();
  t.is(calls.length, 2);

  t.deepEqual(calls[0].args[0], {
    id: 'c1',
    name: 'Name 1',
    description: 'Description 1',
    useCaseIds: ['uc1', 'uc2'],
  });

  t.deepEqual(calls[1].args[0], {
    id: 'c2',
    name: 'Name 2',
    description: 'Description 2',
    useCaseIds: ['uc3'],
  });
});

test('handleUpdateUseCaseCategories', async t => {
  const uc1 = useCaseFactory('uc1');
  uc1.useCaseCategoryId = 'c1';

  const uc2 = useCaseFactory('uc2');
  uc2.useCaseCategoryId = 'c1';

  const uc3 = useCaseFactory('uc3');
  uc3.useCaseCategoryId = 'c2';

  const message = PublishedDraftSuccess.serialize({
    draft: {
      draftId: 'test-id',
      categories: categoriesFactory(3),
      useCases: [uc1, uc2, uc3],
      dataSources: [],
      dataPointGroups: [],
      dataDisplayOrder: {
        dataSources: [],
        dataPointGroups: [],
        useCaseCategories: [],
      },
      personalization: {},
      settings: {},
    },
    txDetails: {
      hash: 'anything',
    },
  });

  const accept = sinon.spy();
  const reject = sinon.spy();

  const create = sinon.stub().returns(Promise.resolve());
  const deleteAll = sinon.stub().returns(Promise.resolve());

  await handleUpdateUseCaseCategories(
    message,
    {accept, reject},
    {
      repository: {deleteAll, create},
      log: {error: t.log, info: t.log},
    },
  );

  t.true(accept.called);
  t.false(reject.called);

  t.true(deleteAll.called);

  t.true(create.called);

  const calls = create.getCalls();
  t.is(calls.length, 2);

  t.deepEqual(calls[0].args[0], {
    id: 'c1',
    companyId: undefined,
    name: 'Name 1',
    description: 'Description 1',
    useCaseIds: ['uc1', 'uc2'],
    useCasesDisplayOrder: ['uc1', 'uc2'],
  });

  t.deepEqual(calls[1].args[0], {
    id: 'c2',
    companyId: undefined,
    name: 'Name 2',
    description: 'Description 2',
    useCaseIds: ['uc3'],
    useCasesDisplayOrder: ['uc1', 'uc2'],
  });
});
