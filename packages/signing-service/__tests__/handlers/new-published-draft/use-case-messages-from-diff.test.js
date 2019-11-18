import test from 'ava';
import * as R from 'ramda';
import {useCaseFactory} from '@datawallet/common/node/tests/factories';
import {
  createAndUpdateUseCaseMessagesFromDiff,
  deleteUseCaseMessagesFromDiff,
} from '../../../lib/handlers/new-published-draft';

test('createAndUpdateUseCaseMessagesFromDiff', t => {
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

  const messages = createAndUpdateUseCaseMessagesFromDiff(d);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddUseCase',
      value: {...omitDraftOnlyFields(useCase1)},
    },
    {
      type: 'permissions/AddUseCase',
      value: {...omitDraftOnlyFields(useCase4)},
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {...omitDraftOnlyFields(useCase2)},
    },
  ]);
});

test('deleteUseCaseMessagesFromDiff', t => {
  const useCase1 = useCaseFactory('1');
  const useCase2 = useCaseFactory('2');
  const useCase3 = useCaseFactory('3');
  const useCase4 = useCaseFactory('4');

  const d = {
    toCreate: [useCase1, useCase4],
    toUpdate: [useCase2],
    toDelete: [useCase3],
  };

  const messages = deleteUseCaseMessagesFromDiff(d);

  t.deepEqual(messages, [
    {
      type: 'permissions/RemoveUseCase',
      value: {id: '3'},
    },
  ]);
});
