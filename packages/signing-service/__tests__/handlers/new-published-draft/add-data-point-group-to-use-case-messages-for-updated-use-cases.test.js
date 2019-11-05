import test from 'ava';
import {
  dataPointGroupFactory,
  useCaseFactory,
} from '@datawallet/common/node/tests/factories';
import {addDataPointGroupToUseCaseMessagesForUpdatedUseCases} from '../../../lib/handlers/new-published-draft';

test('addDataPointGroupToUseCaseMessagesForUpdatedUseCases', t => {
  const useCase1Current = useCaseFactory('uc1');
  const useCase2Current = useCaseFactory('uc2');
  const useCase3Current = useCaseFactory('uc3');

  const dataPointGroup1 = dataPointGroupFactory('dg1');
  const dataPointGroup2 = dataPointGroupFactory('dg2');
  const dataPointGroup3 = dataPointGroupFactory('dg3');
  const dataPointGroup4 = dataPointGroupFactory('dg4');
  const dataPointGroup5 = dataPointGroupFactory('dg5');
  const dataPointGroup6 = dataPointGroupFactory('dg6');

  useCase1Current.dataPointGroups = [
    dataPointGroup1,
    dataPointGroup2,
    dataPointGroup3,
  ];

  useCase2Current.dataPointGroups = [dataPointGroup4];

  useCase3Current.dataPointGroups = [dataPointGroup5, dataPointGroup6];

  const useCase1Draft = useCaseFactory('uc1');
  const useCase2Draft = useCaseFactory('uc2');
  const useCase3Draft = useCaseFactory('uc3');

  useCase1Draft.dataPointGroups = [
    dataPointGroup1,
    dataPointGroup2,
    dataPointGroup4,
  ];

  useCase2Draft.dataPointGroups = [dataPointGroup5, dataPointGroup4];

  useCase3Draft.dataPointGroups = [dataPointGroup5, dataPointGroup6];

  const messages = addDataPointGroupToUseCaseMessagesForUpdatedUseCases(
    [useCase1Current, useCase2Current, useCase3Current],
    [useCase1Draft, useCase2Draft, useCase3Draft],
  );

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc1',
        dataPointGroupId: 'dg4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc2',
        dataPointGroupId: 'dg5',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        useCaseId: 'uc1',
        dataPointGroupId: 'dg3',
        sender: undefined,
      },
    },
  ]);
});
