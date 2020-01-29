import test from 'ava';
import {v4 as uuid} from 'uuid';
import * as R from 'ramda';
import * as sinon from 'sinon';
import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import {useCaseFactory} from '@datawallet/common/node/tests/factories';

import * as Query from '@datawallet/common/node/postgres/query';

import * as Category from '../../../../lib/services/use-cases/models/category';
import * as DataPointGroup from '../../../../lib/services/use-cases/models/data-point-group';
import * as UseCase from '../../../../lib/services/use-cases/models/use-case';
import * as Version from '../../../../lib/services/use-cases/models/version';
import * as DataSource from '../../../../lib/services/use-cases/models/data-source';
import * as Company from '../../../../lib/services/use-cases/models/company';
import * as BusinessCategory from '../../../../lib/services/business-categories/models/business-category';
import handleUpdateUseCaseCategories from '../../../../lib/services/use-cases/handlers/published-draft-success';

const categoryFactory = id => ({
  id: `c${id}`,
  name: `Name ${id}`,
  description: `Description ${id}`,
  useCasesDisplayOrder: ['uc1', 'uc2'],
});
const categoriesFactory = num => R.map(categoryFactory, R.range(1, num + 1));

const withRandomId = (extra = {}) => ({
  id: uuid(),
  publicId: extra.id,
  ...extra,
});

// TODO add spies for the model fns
test('handleUpdateUseCaseCategories', async t => {
  const uc1 = useCaseFactory('uc1');
  uc1.useCaseCategoryId = 'c1';

  const uc2 = useCaseFactory('uc2');
  uc2.useCaseCategoryId = 'c1';

  const uc3 = useCaseFactory('uc3');
  uc3.useCaseCategoryId = 'c2';

  sinon.stub(Query, 'withTransaction').callsArg(0);

  const createCategory = sinon.stub(Category, 'create').callsFake(withRandomId);
  const createDataPointGroup = sinon
    .stub(DataPointGroup, 'create')
    .callsFake(withRandomId);
  const createUseCase = sinon.stub(UseCase, 'create').callsFake(withRandomId);
  const createVersion = sinon.stub(Version, 'create').callsFake(withRandomId);
  const createDataSource = sinon
    .stub(DataSource, 'create')
    .callsFake(withRandomId);
  const addToUseCase = sinon
    .stub(DataPointGroup, 'addToUseCase')
    .callsFake(withRandomId);
  const addToDataPointGroup = sinon
    .stub(DataSource, 'addToDataPointGroup')
    .callsFake(withRandomId);
  const createIfNotExists = sinon
    .stub(Company, 'createIfNotExists')
    .callsFake(withRandomId);
  const createBusinessCategory = sinon
    .stub(BusinessCategory, 'create')
    .callsFake(withRandomId);
  const addBusinessCategoryToDpg = sinon
    .stub(BusinessCategory, 'addToDataPointGroup')
    .callsFake(withRandomId);

  const message = PublishedDraftSuccess.serialize({
    draft: {
      draftId: 'test-id',
      categories: categoriesFactory(3),
      useCases: [uc1, uc2, uc3],
      businessCategories: [{id: 'bc1', name: 'bc1', description: 'bc2 desc'}],
      dataSources: [{id: 'ds1', name: 'ds1', description: 'ds1 desc'}],
      dataPointGroups: [
        {
          id: 'dpg1',
          name: 'dpg1',
          description: 'dpg1 desc',
          ccpaPITag: 'any',
          dataSources: ['ds1'],
          businessCategories: [
            {
              id: 'bc1',
              categoryType: 'buyers',
            },
            {
              id: 'bc1',
              categoryType: 'shares',
            },
          ],
        },
      ],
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

  await handleUpdateUseCaseCategories(
    message,
    {accept, reject},
    {
      log: {error: t.log, info: t.log},
    },
  );

  t.is(createCategory.callCount, 3);
  t.is(createDataPointGroup.callCount, 1);
  t.is(createUseCase.callCount, 3);
  t.is(createVersion.callCount, 1);
  t.is(createDataSource.callCount, 1);
  t.is(addToUseCase.callCount, 3);
  t.is(addToDataPointGroup.callCount, 1);
  t.is(createIfNotExists.callCount, 1);
  t.is(createBusinessCategory.callCount, 1);
  t.is(addBusinessCategoryToDpg.callCount, 2);

  t.true(accept.called);
  t.false(reject.called);
});
