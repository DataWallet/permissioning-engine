import test from 'ava';
import * as R from 'ramda';
import sinon from 'sinon';
import {
  NewPublishedDraft,
  PublishedDraftSuccess,
} from '@datawallet/bus-stop/lib/messages/draft';
import {
  dataSourceFactory,
  dataPointGroupFactory,
  useCaseFactory,
} from '@datawallet/common/node/tests/factories';
import * as dataSourceMethods from '../../../lib/methods/data-sources';
import * as dataPointGroupMethods from '../../../lib/methods/data-point-groups';
import * as useCaseMethods from '../../../lib/methods/use-cases';
import handleNewPublishedDraft from '../../../lib/handlers/new-published-draft';

test('handlePublishedDraft', async t => {
  const dataSource1 = dataSourceFactory('ds1'); // Will be removed
  const dataSource2 = dataSourceFactory('ds2');

  const dataSource3 = dataSourceFactory('ds3'); // Will be added

  const dataPointGroup1Current = dataPointGroupFactory('dg1');
  const dataPointGroup2Current = dataPointGroupFactory('dg2'); // Will be removed
  const dataPointGroup3Current = dataPointGroupFactory('dg3'); // Will be removed
  const dataPointGroup4Current = dataPointGroupFactory('dg4');
  const dataPointGroup5Current = dataPointGroupFactory('dg5');

  const dataPointGroup1Draft = dataPointGroupFactory('dg1');
  const dataPointGroup4Draft = dataPointGroupFactory('dg4');
  const dataPointGroup5Draft = dataPointGroupFactory('dg5');
  const dataPointGroup6Draft = dataPointGroupFactory('dg6'); // Will be added

  const useCase1Current = useCaseFactory('uc1');
  const useCase2Current = useCaseFactory('uc2'); // Will be removed
  const useCase3Current = useCaseFactory('uc3');

  const useCase1Draft = useCaseFactory('uc1');
  const useCase3Draft = useCaseFactory('uc3');
  const useCase4Draft = useCaseFactory('uc4'); // Will be added

  //Define Draft ----------------------------------------

  dataPointGroup1Draft.dataSources = R.pluck('id', [dataSource2]);
  dataPointGroup4Draft.dataSources = R.pluck('id', [dataSource2]);
  dataPointGroup5Draft.dataSources = R.pluck('id', [dataSource3]);
  dataPointGroup6Draft.dataSources = R.pluck('id', [dataSource2, dataSource3]);

  useCase1Draft.dataPointGroups = R.pluck('id', [
    dataPointGroup1Draft,
    dataPointGroup6Draft,
  ]);
  useCase3Draft.dataPointGroups = R.pluck('id', [dataPointGroup6Draft]);
  useCase4Draft.dataPointGroups = R.pluck('id', [
    dataPointGroup4Draft,
    dataPointGroup5Draft,
  ]);

  const draft = {
    categories: [],
    useCases: [useCase1Draft, useCase3Draft, useCase4Draft],
    dataPointGroups: [
      dataPointGroup1Draft,
      dataPointGroup6Draft,
      dataPointGroup4Draft,
      dataPointGroup5Draft,
    ],
    dataSources: [dataSource2, dataSource3],
    dataDisplayOrder: {
      dataSources: [],
      dataPointGroups: [],
      useCaseCategories: [],
    },
    personalization: {},
    settings: {},
    draftId: 'test-id',
  };

  //Get Current ----------------------------------------

  const getDataSources = sinon
    .stub(dataSourceMethods, 'getDataSources')
    .returns([dataSource1, dataSource2]);

  const getDataPointGroups = sinon
    .stub(dataPointGroupMethods, 'getDataPointGroups')
    .returns([
      {
        dataPointGroup: dataPointGroup1Current,
        dataSources: R.pluck('id', [dataSource1, dataSource2]),
      },
      {
        dataPointGroup: dataPointGroup2Current,
        dataSources: R.pluck('id', [dataSource1, dataSource2]),
      },
      {
        dataPointGroup: dataPointGroup3Current,
        dataSources: R.pluck('id', []),
      },
      {
        dataPointGroup: dataPointGroup4Current,
        dataSources: R.pluck('id', []),
      },
      {
        dataPointGroup: dataPointGroup5Current,
        dataSources: R.pluck('id', [dataSource2]),
      },
    ]);

  const getUseCases = sinon.stub(useCaseMethods, 'getUseCases').returns([
    {
      useCase: useCase1Current,
      dataPointGroups: R.pluck('id', [
        dataPointGroup1Current,
        dataPointGroup2Current,
      ]),
    },
    {
      useCase: useCase2Current,
      dataPointGroups: R.pluck('id', [dataPointGroup3Current]),
    },
    {
      useCase: useCase3Current,
      dataPointGroups: R.pluck('id', [
        dataPointGroup4Current,
        dataPointGroup5Current,
      ]),
    },
  ]);

  const sendSignedMessage = sinon.mock().returns(Promise.resolve('test-hash'));
  const send = sinon.mock().returns(Promise.resolve());

  const accept = sinon.spy();
  const reject = sinon.spy();

  const message = NewPublishedDraft.serialize(draft);

  await handleNewPublishedDraft(
    message,
    {accept, reject},
    {log: {error: t.log, debug: t.log}, sendSignedMessage, send},
  );

  const omitDraftOnlyFieldsFromUseCases = R.omit([
    'dataPointGroups',
    'useCaseCategoryId',
  ]);

  const omitDraftOnlyFieldsFromDataPointGroups = R.omit(['dataSources']);

  const expectedCosmosMessages = [
    {
      type: 'permissions/AddUseCase',
      value: {
        ...omitDraftOnlyFieldsFromUseCases(useCase4Draft),
      },
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {
        ...omitDraftOnlyFieldsFromUseCases(useCase1Draft),
      },
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {
        ...omitDraftOnlyFieldsFromUseCases(useCase3Draft),
      },
    },
    {
      type: 'permissions/AddDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup6Draft),
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup1Draft),
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup4Draft),
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup5Draft),
      },
    },
    {
      type: 'permissions/AddDataSource',
      value: {
        ...dataSource3,
      },
    },
    {
      type: 'permissions/UpdateDataSource',
      value: {
        ...dataSource2,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg4',
        useCaseId: 'uc4',
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg5',
        useCaseId: 'uc4',
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg6',
        useCaseId: 'uc1',
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg6',
        useCaseId: 'uc3',
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg2',
        useCaseId: 'uc1',
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg4',
        useCaseId: 'uc3',
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg5',
        useCaseId: 'uc3',
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataSourceId: 'ds2',
        dataPointGroupId: 'dg6',
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataSourceId: 'ds3',
        dataPointGroupId: 'dg6',
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataSourceId: 'ds2',
        dataPointGroupId: 'dg4',
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataSourceId: 'ds3',
        dataPointGroupId: 'dg5',
      },
    },
    {
      type: 'permissions/RemoveDataSourceFromDataPointGroup',
      value: {
        dataSourceId: 'ds1',
        dataPointGroupId: 'dg1',
      },
    },
    {
      type: 'permissions/RemoveDataSourceFromDataPointGroup',
      value: {
        dataSourceId: 'ds2',
        dataPointGroupId: 'dg5',
      },
    },
    {
      type: 'permissions/RemoveUseCase',
      value: {
        id: 'uc2',
      },
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {
        id: 'dg2',
      },
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {
        id: 'dg3',
      },
    },
    {
      type: 'permissions/RemoveDataSource',
      value: {
        id: 'ds1',
      },
    },
  ];

  t.true(getDataSources.called);
  t.true(getDataPointGroups.called);
  t.true(getUseCases.called);

  t.false(reject.called);
  t.true(accept.called);

  t.true(sendSignedMessage.called);
  const actualMessages = sendSignedMessage.getCall(0).args[0];
  t.deepEqual(expectedCosmosMessages, actualMessages);

  t.true(send.called);
  t.deepEqual(
    PublishedDraftSuccess.serialize({draft, txDetails: {hash: 'test-hash'}}),
    send.getCall(0).args[0],
  );
});
