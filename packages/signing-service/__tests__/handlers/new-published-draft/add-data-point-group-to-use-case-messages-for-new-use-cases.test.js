import test from 'ava';
import {
  dataPointGroupFactory,
  useCaseFactory,
} from '@datawallet/common/node/tests/factories';
import {addDataPointGroupToUseCaseMessagesForNewUseCases} from '../../../lib/handlers/new-published-draft';

test('addDataPointGroupToUseCaseMessagesForNewUseCases', t => {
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

  const messages = addDataPointGroupToUseCaseMessagesForNewUseCases([
    useCase1,
    useCase2,
    useCase3,
  ]);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc1',
        dataPointGroupId: 'dg1',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc1',
        dataPointGroupId: 'dg2',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc1',
        dataPointGroupId: 'dg3',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc2',
        dataPointGroupId: 'dg4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc3',
        dataPointGroupId: 'dg5',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc3',
        dataPointGroupId: 'dg6',
        sender: undefined,
      },
    },
  ]);
});
