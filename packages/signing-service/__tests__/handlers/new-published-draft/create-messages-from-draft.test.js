import test from 'ava';
import * as R from 'ramda';
import {
  dataPointGroupFactory,
  useCaseFactory,
} from '@datawallet/common/node/tests/factories';
import {createMessagesFromDraft} from '../../../lib/handlers/new-published-draft';

test('createMessagesFromDraft', t => {
  const dataPointGroup1 = dataPointGroupFactory('dg1');
  const dataPointGroup2 = dataPointGroupFactory('dg2');
  const dataPointGroup3 = dataPointGroupFactory('dg3');
  const dataPointGroup4 = dataPointGroupFactory('dg4');
  const dataPointGroup5 = dataPointGroupFactory('dg5');
  const dataPointGroup6 = dataPointGroupFactory('dg6');

  const useCase1Current = useCaseFactory('uc1');
  const useCase2Current = useCaseFactory('uc2');
  const useCase3Current = useCaseFactory('uc3');

  const useCase1Draft = useCaseFactory('uc1');
  const useCase3Draft = useCaseFactory('uc3');
  const useCase4Draft = useCaseFactory('uc4');

  useCase1Current.dataPointGroups = [dataPointGroup1, dataPointGroup2];

  useCase2Current.dataPointGroups = [dataPointGroup3];

  useCase3Current.dataPointGroups = [dataPointGroup4, dataPointGroup5];

  const current = {
    useCases: [useCase1Current, useCase2Current, useCase3Current],
    dataPointGroups: [
      dataPointGroup1,
      dataPointGroup2,
      dataPointGroup3,
      dataPointGroup4,
      dataPointGroup5,
    ],
  };

  useCase1Draft.dataPointGroups = [dataPointGroup1, dataPointGroup6];

  useCase3Draft.dataPointGroups = [dataPointGroup6];

  useCase4Draft.dataPointGroups = [dataPointGroup4, dataPointGroup5];

  const draft = {
    useCases: [useCase1Draft, useCase3Draft, useCase4Draft],
    dataPointGroups: [
      dataPointGroup1,
      dataPointGroup6,
      dataPointGroup4,
      dataPointGroup5,
    ],
  };

  const messages = createMessagesFromDraft(current, draft);

  const omitDraftOnlyFieldsFromDataPointGroups = R.omit([
    'dataObjectId',
    'dataSources',
  ]);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddUseCase',
      value: {
        ...R.omit(['dataPointGroups', 'useCaseCategoryId'], useCase4Draft),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {
        ...R.omit(['dataPointGroups', 'useCaseCategoryId'], useCase1Draft),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {
        ...R.omit(['dataPointGroups', 'useCaseCategoryId'], useCase3Draft),
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveUseCase',
      value: {
        id: 'uc2',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup6),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup1),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup4),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup5),
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {
        id: 'dg2',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {
        id: 'dg3',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg4',
        useCaseId: 'uc4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg5',
        useCaseId: 'uc4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg6',
        useCaseId: 'uc1',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg6',
        useCaseId: 'uc3',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg2',
        useCaseId: 'uc1',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg4',
        useCaseId: 'uc3',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg5',
        useCaseId: 'uc3',
        sender: undefined,
      },
    },
  ]);
});
