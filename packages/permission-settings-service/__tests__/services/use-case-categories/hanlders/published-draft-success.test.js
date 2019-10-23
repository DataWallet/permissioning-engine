import test from 'ava';
import * as R from 'ramda';
import * as sinon from 'sinon';
import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';

import handleUpdateUseCaseCategories, {
  categoryIdsToUseCaseIdsMapping,
  categoriesById,
  mappingToCatogryDtos,
  storeDtos,
} from '../../../../lib/services/use-case-categories/handlers/published-draft-success';

// import * as categoriesStorage from '../../../../lib/services/use-case-categories/storage'

const categoryFactory = id => ({
  id: `c${id}`,
  name: `Name ${id}`,
  description: `Description ${id}`,
});

const categoriesFactory = num => R.map(categoryFactory, R.range(1, num + 1));

test('categoryIdsToUseCaseIdsMapping', t => {
  const useCases = [
    {
      id: 'uc1',
      useCaseCategoryId: 'c1',
    },
    {
      id: 'uc2',
      useCaseCategoryId: 'c1',
    },
    {
      id: 'uc3',
      useCaseCategoryId: 'c2',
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
      ...categoryFactory('1'),
      useCaseIds: ['uc1', 'uc2'],
    },
    {
      ...categoryFactory('2'),
      useCaseIds: ['uc3'],
    },
  ];

  const setCategory = sinon.stub().returns(Promise.resolve());

  await storeDtos(dtos, setCategory);

  t.true(setCategory.called);

  const calls = setCategory.getCalls();
  t.is(calls.length, 2);

  t.is(calls[0].args[0], 'c1');
  t.deepEqual(calls[0].args[1], {
    name: 'Name 1',
    description: 'Description 1',
    useCaseIds: ['uc1', 'uc2'],
  });

  t.is(calls[1].args[0], 'c2');
  t.deepEqual(calls[1].args[1], {
    name: 'Name 2',
    description: 'Description 2',
    useCaseIds: ['uc3'],
  });
});

test('handleUpdateUseCaseCategories', async t => {
  const message = PublishedDraftSuccess.serialize({
    categories: categoriesFactory(3),
    useCases: [
      {
        id: 'uc1',
        useCaseCategoryId: 'c1',
      },
      {
        id: 'uc2',
        useCaseCategoryId: 'c1',
      },
      {
        id: 'uc3',
        useCaseCategoryId: 'c2',
      },
    ],
  });

  const accept = sinon.spy();
  const reject = sinon.spy();

  const setCategory = sinon.stub().returns(Promise.resolve());
  const deleteCategories = sinon.stub().returns(Promise.resolve());

  await handleUpdateUseCaseCategories(
    message,
    {accept, reject},
    {
      repository: {deleteCategories, setCategory},
    },
  );

  t.true(accept.called);
  t.false(reject.called);

  t.true(deleteCategories.called);

  t.true(setCategory.called);

  const calls = setCategory.getCalls();
  t.is(calls.length, 2);

  t.is(calls[0].args[0], 'c1');
  t.deepEqual(calls[0].args[1], {
    name: 'Name 1',
    description: 'Description 1',
    useCaseIds: ['uc1', 'uc2'],
  });

  t.is(calls[1].args[0], 'c2');
  t.deepEqual(calls[1].args[1], {
    name: 'Name 2',
    description: 'Description 2',
    useCaseIds: ['uc3'],
  });
});
