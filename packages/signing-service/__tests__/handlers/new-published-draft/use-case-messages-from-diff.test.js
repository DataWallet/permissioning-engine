import test from 'ava';
import * as R from 'ramda';
import {useCaseFactory} from '@datawallet/common/node/tests/factories';
import {useCaseMessagesFromDiff} from '../../../lib/handlers/new-published-draft';

test('useCaseMessagesFromDiff', t => {
  const useCase1 = useCaseFactory('1');
  const useCase2 = useCaseFactory('2');
  const useCase3 = useCaseFactory('3');
  const useCase4 = useCaseFactory('4');

  const d = {
    toCreate: [useCase1, useCase4],
    toUpdate: [useCase2],
    toDelete: [useCase3],
  };

  const omitDraftOnlyFields = R.omit(['dataPointGroups', 'useCaseCategoryId']);

  const messages = useCaseMessagesFromDiff(d);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddUseCase',
      value: {...omitDraftOnlyFields(useCase1), sender: undefined},
    },
    {
      type: 'permissions/AddUseCase',
      value: {...omitDraftOnlyFields(useCase4), sender: undefined},
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {...omitDraftOnlyFields(useCase2), sender: undefined},
    },
    {
      type: 'permissions/RemoveUseCase',
      value: {id: '3', sender: undefined},
    },
  ]);
});
