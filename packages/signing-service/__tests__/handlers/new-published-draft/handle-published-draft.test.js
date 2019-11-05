import test from 'ava';
import * as R from 'ramda';
import sinon from 'sinon';
import * as bus from '@datawallet/bus-stop';
import {
  NewPublishedDraft,
  PublishedDraftSuccess,
} from '@datawallet/bus-stop/lib/messages/draft';
import {
  dataPointGroupFactory,
  useCaseFactory,
} from '@datawallet/common/node/tests/factories';
import * as dataPointGroupMethods from '../../../lib/methods/data-point-groups';
import * as useCaseMethods from '../../../lib/methods/use-cases';
import * as cosmosService from '../../../lib/services/cosmos/send-signed-message';
import handleNewPublishedDraft from '../../../lib/handlers/new-published-draft';

test('handlePublishedDraft', async t => {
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

  useCase1Draft.dataPointGroups = [dataPointGroup1, dataPointGroup6];
  useCase3Draft.dataPointGroups = [dataPointGroup6];
  useCase4Draft.dataPointGroups = [dataPointGroup4, dataPointGroup5];

  const draft = {
    categories: [],
    useCases: [useCase1Draft, useCase3Draft, useCase4Draft],
    dataPointGroups: [
      dataPointGroup1,
      dataPointGroup6,
      dataPointGroup4,
      dataPointGroup5,
    ],
    dataSources: [],
    dataDisplayOrder: {
      dataSources: [],
      dataPointGroups: [],
      useCaseCategories: [],
    },
  };

  const getDataPointGroups = sinon
    .stub(dataPointGroupMethods, 'getDataPointGroups')
    .returns([
      dataPointGroup1,
      dataPointGroup2,
      dataPointGroup3,
      dataPointGroup4,
      dataPointGroup5,
    ]);

  const getUseCases = sinon.stub(useCaseMethods, 'getUseCases').returns({
    useCases: [
      {
        useCase: useCase1Current,
        dataPointGroups: [dataPointGroup1, dataPointGroup2],
      },
      {
        useCase: useCase2Current,
        dataPointGroups: [dataPointGroup3],
      },
      {
        useCase: useCase3Current,
        dataPointGroups: [dataPointGroup4, dataPointGroup5],
      },
    ],
  });

  const sendSignedMessage = sinon
    .stub(cosmosService, 'sendSignedMessage')
    .returns(Promise.resolve());
  const busSend = sinon.stub(bus, 'send').returns(Promise.resolve());

  const accept = sinon.spy();
  const reject = sinon.spy();

  const message = NewPublishedDraft.serialize(draft);

  await handleNewPublishedDraft(
    message,
    {accept, reject},
    {log: {error: t.log}, cluster: {cosmosRestUrl: 'asdf'}},
  );

  const sender = 'cosmos1xrrz0ex7zsvqfg3twdjx9m3zjmk36fnqe4wpgu';

  const omitDraftOnlyFieldsFromUseCases = R.omit([
    'dataPointGroups',
    'useCaseCategoryId',
  ]);

  const omitDraftOnlyFieldsFromDataPointGroups = R.omit([
    'dataObjectId',
    'dataSources',
  ]);

  const expectedCosmosMessages = [
    {
      type: 'permissions/AddUseCase',
      value: {
        ...omitDraftOnlyFieldsFromUseCases(useCase4Draft),
        sender,
      },
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {
        ...omitDraftOnlyFieldsFromUseCases(useCase1Draft),
        sender,
      },
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {
        ...omitDraftOnlyFieldsFromUseCases(useCase3Draft),
        sender,
      },
    },
    {
      type: 'permissions/RemoveUseCase',
      value: {
        id: 'uc2',
        sender,
      },
    },
    {
      type: 'permissions/AddDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup6),
        sender,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup1),
        sender,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup4),
        sender,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup5),
        sender,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {
        id: 'dg2',
        sender,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {
        id: 'dg3',
        sender,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg4',
        useCaseId: 'uc4',
        sender,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg5',
        useCaseId: 'uc4',
        sender,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg6',
        useCaseId: 'uc1',
        sender,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg6',
        useCaseId: 'uc3',
        sender,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg2',
        useCaseId: 'uc1',
        sender,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg4',
        useCaseId: 'uc3',
        sender,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg5',
        useCaseId: 'uc3',
        sender,
      },
    },
  ];

  t.true(getDataPointGroups.called);
  t.true(getUseCases.called);

  t.false(reject.called);
  t.true(accept.called);

  t.true(sendSignedMessage.called);
  t.deepEqual(expectedCosmosMessages, sendSignedMessage.getCall(0).args[0]);

  t.true(busSend.called);
  t.deepEqual(
    PublishedDraftSuccess.serialize(draft),
    busSend.getCall(0).args[0],
  );
});
