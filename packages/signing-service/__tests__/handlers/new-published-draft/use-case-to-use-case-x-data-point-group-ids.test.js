import test from 'ava';
import {
  dataPointGroupFactory,
  useCaseFactory,
} from '@datawallet/common/node/tests/factories';
import {useCasesToUseCaseIdsXDataPointGroupIds} from '../../../lib/handlers/new-published-draft';

test('useCasesToUseCaseIdsXDataPointGroupIds', t => {
  const useCase1 = useCaseFactory('uc1');
  const useCase2 = useCaseFactory('uc2');
  const useCase3 = useCaseFactory('uc3');

  useCase1.dataPointGroups = [
    dataPointGroupFactory('dg1'),
    dataPointGroupFactory('dg2'),
    dataPointGroupFactory('dg3'),
  ];

  useCase2.dataPointGroups = [dataPointGroupFactory('dg4')];

  useCase3.dataPointGroups = [
    dataPointGroupFactory('dg5'),
    dataPointGroupFactory('dg6'),
  ];

  const xprod = useCasesToUseCaseIdsXDataPointGroupIds([
    useCase1,
    useCase2,
    useCase3,
  ]);

  t.deepEqual(xprod, [
    ['uc1', 'dg1'],
    ['uc1', 'dg2'],
    ['uc1', 'dg3'],

    ['uc2', 'dg4'],

    ['uc3', 'dg5'],
    ['uc3', 'dg6'],
  ]);
});
