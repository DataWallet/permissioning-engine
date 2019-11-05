import test from 'ava';
import {useCaseFactory} from '@datawallet/common/node/tests/factories';
import {selectCurrentRecordsInDraft} from '../../../lib/handlers/new-published-draft';

test('selectCurrentRecordsInDraft', t => {
  const useCase1Current = useCaseFactory('uc1');
  const useCase2Current = useCaseFactory('uc2');
  const useCase3Current = useCaseFactory('uc3');

  const useCase1Draft = useCaseFactory('uc1', true);
  useCase1Draft.shortDescription = 'Draft 1';

  const useCase2Draft = useCaseFactory('uc2', true);
  useCase2Draft.shortDescription = 'Draft 2';

  const currentUseCasesInDraft = selectCurrentRecordsInDraft(
    [useCase1Current, useCase2Current, useCase3Current],
    [useCase1Draft, useCase2Draft],
  );

  t.deepEqual(currentUseCasesInDraft, [useCase1Current, useCase2Current]);
  t.notDeepEqual(currentUseCasesInDraft, [useCase1Draft, useCase2Draft]);
});
