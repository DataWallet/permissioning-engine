import test from 'ava';
import * as R from 'ramda';
import {
  dataSourceFactory,
  dataPointGroupFactory,
  useCaseFactory,
} from '@datawallet/common/node/tests/factories';
import {createMessagesFromDraft} from '../../../lib/handlers/new-published-draft';

test('createMessagesFromDraft', t => {
  const dataSource1 = dataSourceFactory('ds1'); //Will be removed
  const dataSource2 = dataSourceFactory('ds2');

  const dataSource3 = dataSourceFactory('ds3'); //Will be added

  const dataPointGroup1Current = dataPointGroupFactory('dg1');
  const dataPointGroup2Current = dataPointGroupFactory('dg2'); //Will be removed
  const dataPointGroup3Current = dataPointGroupFactory('dg3'); //Will be remved
  const dataPointGroup4Current = dataPointGroupFactory('dg4');
  const dataPointGroup5Current = dataPointGroupFactory('dg5');

  const dataPointGroup1Draft = dataPointGroupFactory('dg1');
  const dataPointGroup4Draft = dataPointGroupFactory('dg4');
  const dataPointGroup5Draft = dataPointGroupFactory('dg5');
  const dataPointGroup6Draft = dataPointGroupFactory('dg6'); //Will be added

  const useCase1Current = useCaseFactory('uc1');
  const useCase2Current = useCaseFactory('uc2'); //Will be removed
  const useCase3Current = useCaseFactory('uc3');

  const useCase1Draft = useCaseFactory('uc1');
  const useCase3Draft = useCaseFactory('uc3');
  const useCase4Draft = useCaseFactory('uc4'); //Will be added

  //Define Current -----------------------------------

  dataPointGroup1Current.dataSources = [dataSource1, dataSource2];
  dataPointGroup2Current.dataSources = [dataSource1, dataSource2];
  dataPointGroup3Current.dataSources = [];
  dataPointGroup4Current.dataSources = [];
  dataPointGroup5Current.dataSources = [dataSource2];

  useCase1Current.dataPointGroups = [
    dataPointGroup1Current,
    dataPointGroup2Current,
  ];

  useCase2Current.dataPointGroups = [dataPointGroup3Current];

  useCase3Current.dataPointGroups = [
    dataPointGroup4Current,
    dataPointGroup5Current,
  ];

  const current = {
    useCases: [useCase1Current, useCase2Current, useCase3Current],
    dataPointGroups: [
      dataPointGroup1Current,
      dataPointGroup2Current,
      dataPointGroup3Current,
      dataPointGroup4Current,
      dataPointGroup5Current,
    ],
    dataSources: [dataSource1, dataSource2],
  };

  //Define Draft -----------------------------------

  dataPointGroup1Draft.dataSources = [dataSource2];
  dataPointGroup4Draft.dataSources = [];
  dataPointGroup5Draft.dataSources = [dataSource3];
  dataPointGroup6Draft.dataSources = [dataSource2, dataSource3];

  useCase1Draft.dataPointGroups = [dataPointGroup1Draft, dataPointGroup6Draft];
  useCase3Draft.dataPointGroups = [dataPointGroup6Draft];
  useCase4Draft.dataPointGroups = [dataPointGroup4Draft, dataPointGroup5Draft];

  const draft = {
    useCases: [useCase1Draft, useCase3Draft, useCase4Draft],
    dataPointGroups: [
      dataPointGroup1Draft,
      dataPointGroup6Draft,
      dataPointGroup4Draft,
      dataPointGroup5Draft,
    ],
    dataSources: [dataSource2, dataSource3],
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
      type: 'permissions/AddDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup6Draft),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup1Draft),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup4Draft),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup5Draft),
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataSource',
      value: {
        ...dataSource3,
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataSource',
      value: {
        ...dataSource2,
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
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataSourceId: 'ds2',
        dataPointGroupId: 'dg6',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataSourceId: 'ds3',
        dataPointGroupId: 'dg6',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataSourceId: 'ds3',
        dataPointGroupId: 'dg5',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataSourceFromDataPointGroup',
      value: {
        dataSourceId: 'ds1',
        dataPointGroupId: 'dg1',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataSourceFromDataPointGroup',
      value: {
        dataSourceId: 'ds2',
        dataPointGroupId: 'dg5',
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
      type: 'permissions/RemoveDataSource',
      value: {
        id: 'ds1',
        sender: undefined,
      },
    },
  ]);
});
