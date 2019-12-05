import test from 'ava';
import * as R from 'ramda';
import * as sinon from 'sinon';
import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import {useCaseFactory} from '@datawallet/common/node/tests/factories';

import handleUpdateUseCaseCategories from '../../../../lib/services/use-cases/handlers/published-draft-success';

const categoryFactory = id => ({
  id: `c${id}`,
  name: `Name ${id}`,
  description: `Description ${id}`,
  useCasesDisplayOrder: ['uc1', 'uc2'],
});
const categoriesFactory = num => R.map(categoryFactory, R.range(1, num + 1));

// TODO add spies for the model fns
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

  await handleUpdateUseCaseCategories(
    message,
    {accept, reject},
    {
      log: {error: t.log, info: t.log},
    },
  );

  t.true(accept.called);
  t.false(reject.called);
});
