/* eslint-disable react-hooks/rules-of-hooks */

import * as R from 'ramda';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {
  NewPublishedDraft,
  PublishedDraftSuccess,
} from '@datawallet/bus-stop/lib/messages/draft';
import {getDataSources} from '../methods/data-sources';
import {getDataPointGroups} from '../methods/data-point-groups';
import {getUseCases} from '../methods/use-cases';
import {
  MsgAddUseCase,
  MsgUpdateUseCase,
  MsgRemoveUseCase,
  MsgAddDataPointGroup,
  MsgUpdateDataPointGroup,
  MsgRemoveDataPointGroup,
  MsgAddDataPointGroupToUseCase,
  MsgRemoveDataPointGroupFromUseCase,
  MsgAddDataSource,
  MsgUpdateDataSource,
  MsgRemoveDataSource,
  MsgAddDataSourceToDataPointGroup,
  MsgRemoveDataSourceFromDataPointGroup,
} from '../services/cosmos/messages';
import {adminData} from '../services/cosmos/send-signed-message';

function parseCosmosUseCase({useCase, dataPointGroups}) {
  return {
    ...useCase,
    dataPointGroups,
  };
}

export function parseCosmosUseCasesResponse({useCases}) {
  return useCases.map(parseCosmosUseCase);
}

export function diffDraft(current, draft) {
  const cmpId = (a, b) => a.id === b.id;
  const toCreate = R.differenceWith(cmpId, draft, current);
  const toDelete = R.differenceWith(cmpId, current, draft);
  const toUpdate = R.differenceWith(cmpId, draft, toCreate);
  return {
    toCreate,
    toDelete,
    toUpdate,
  };
}

export function createAndUpdateUseCaseMessagesFromDiff(d) {
  return [
    ...R.map(MsgAddUseCase, d.toCreate),
    ...R.map(MsgUpdateUseCase, d.toUpdate),
  ];
}

export function deleteUseCaseMessagesFromDiff(d) {
  return [...R.map(MsgRemoveUseCase, d.toDelete)];
}

function parseCosmosDataPointGroup({dataPointGroup, dataSources}) {
  return {
    ...dataPointGroup,
    dataSources,
  };
}

export function parseCosmosDataPointGroupsResponse({dataPointGroups}) {
  return dataPointGroups.map(parseCosmosDataPointGroup);
}

export function createAndUpdateDataPointGroupMessagesFromDiff(d) {
  return [
    ...R.map(MsgAddDataPointGroup, d.toCreate),
    ...R.map(MsgUpdateDataPointGroup, d.toUpdate),
  ];
}

export function deleteDataPointGroupMessagesFromDiff(d) {
  return [...R.map(MsgRemoveDataPointGroup, d.toDelete)];
}

export const parseCosmosDataSourcesResponse = R.identity;

export function createAndUpdateDataSourceMessagesFromDiff(d) {
  return [
    ...R.map(MsgAddDataSource, d.toCreate),
    ...R.map(MsgUpdateDataSource, d.toUpdate),
  ];
}

export function deleteDataSourceMessagesFromDiff(d) {
  return [...R.map(MsgRemoveDataSource, d.toDelete)];
}

export const dataPointGroupsToDataPointGroupIdsXDataSourceIds = R.chain(
  R.pipe(
    R.pick(['id', 'dataSources']),
    R.evolve({
      id: x => [x],
      dataSources: R.map(R.prop('id')),
    }),
    R.toPairs,
    R.map(R.last),
    R.apply(R.xprod),
  ),
);

export const useCasesToUseCaseIdsXDataPointGroupIds = R.chain(
  R.pipe(
    R.pick(['id', 'dataPointGroups']),
    R.evolve({
      id: x => [x],
      dataPointGroups: R.map(R.prop('id')),
    }),
    R.toPairs,
    R.map(R.last),
    R.apply(R.xprod),
  ),
);

const dataSourceToDataPointGroupTupleMessageFactory = factory => ([
  dataPointGroupId,
  dataSourceId,
]) => factory({dataPointGroupId, dataSourceId});

const dataSourceToDataPointGroupTupleToAdd = dataSourceToDataPointGroupTupleMessageFactory(
  MsgAddDataSourceToDataPointGroup,
);

const dataSourceToDataPointGroupTupleToRemove = dataSourceToDataPointGroupTupleMessageFactory(
  MsgRemoveDataSourceFromDataPointGroup,
);

const dataPointGroupToUseCaseTupleMessageFactory = factory => ([
  useCaseId,
  dataPointGroupId,
]) => factory({useCaseId, dataPointGroupId});

const dataPointGroupToUseCaseTupleToAdd = dataPointGroupToUseCaseTupleMessageFactory(
  MsgAddDataPointGroupToUseCase,
);

const dataPointGroupToUseCaseTupleToRemove = dataPointGroupToUseCaseTupleMessageFactory(
  MsgRemoveDataPointGroupFromUseCase,
);

export function addDataPointGroupToUseCaseMessagesForNewUseCases(newUseCases) {
  return R.pipe(
    useCasesToUseCaseIdsXDataPointGroupIds,
    R.map(dataPointGroupToUseCaseTupleToAdd),
  )(newUseCases);
}

export function addDataSourceToDataPointGroupMessagesForNewDataPointGroups(
  newDataPointGroups,
) {
  return R.pipe(
    dataPointGroupsToDataPointGroupIdsXDataSourceIds,
    R.map(dataSourceToDataPointGroupTupleToAdd),
  )(newDataPointGroups);
}

export function addDataSourceToDataPointGroupMessagesForUpdatedDataPointGroups(
  updatedDataPointGroupsCurrent,
  updatedDataPointGroupsDraft,
) {
  const xprodCurrent = dataPointGroupsToDataPointGroupIdsXDataSourceIds(
    updatedDataPointGroupsCurrent,
  );
  const xprodDraft = dataPointGroupsToDataPointGroupIdsXDataSourceIds(
    updatedDataPointGroupsDraft,
  );

  const cmp = (
    [dataPointGroupIdA, dataSourceIdA],
    [dataPointGroupIdB, dataSourceIdB],
  ) =>
    dataPointGroupIdA === dataPointGroupIdB && dataSourceIdA === dataSourceIdB;

  const toCreate = R.differenceWith(cmp, xprodDraft, xprodCurrent);
  const toDelete = R.differenceWith(cmp, xprodCurrent, xprodDraft);

  return [
    ...R.map(dataSourceToDataPointGroupTupleToAdd, toCreate),
    ...R.map(dataSourceToDataPointGroupTupleToRemove, toDelete),
  ];
}

export function addDataPointGroupToUseCaseMessagesForUpdatedUseCases(
  updatedUseCasesCurrent,
  updatedUseCasesDraft,
) {
  const xprodCurrent = useCasesToUseCaseIdsXDataPointGroupIds(
    updatedUseCasesCurrent,
  );
  const xprodDraft = useCasesToUseCaseIdsXDataPointGroupIds(
    updatedUseCasesDraft,
  );

  const cmp = (
    [useCaseIdA, dataPointGroupIdA],
    [useCaseIdB, dataPointGroupIdB],
  ) => useCaseIdA === useCaseIdB && dataPointGroupIdA === dataPointGroupIdB;

  const toCreate = R.differenceWith(cmp, xprodDraft, xprodCurrent);
  const toDelete = R.differenceWith(cmp, xprodCurrent, xprodDraft);

  return [
    ...R.map(dataPointGroupToUseCaseTupleToAdd, toCreate),
    ...R.map(dataPointGroupToUseCaseTupleToRemove, toDelete),
  ];
}

export const selectCurrentRecordsInDraft = R.innerJoin(
  (current, draft) => current.id === draft.id,
);

export function createMessagesFromDraft(current, draft) {
  const useCasesDiff = diffDraft(current.useCases, draft.useCases);
  const dataPointGroupsDiff = diffDraft(
    current.dataPointGroups,
    draft.dataPointGroups,
  );
  const dataSourcesDiff = diffDraft(current.dataSources, draft.dataSources);

  const updatedUseCasesDraft = useCasesDiff.toUpdate;
  const updatedUseCasesCurrent = selectCurrentRecordsInDraft(
    current.useCases,
    updatedUseCasesDraft,
  );

  const updatedDataPointGroupsDraft = dataPointGroupsDiff.toUpdate;
  const updatedDataPointGroupsCurrent = selectCurrentRecordsInDraft(
    current.dataPointGroups,
    updatedDataPointGroupsDraft,
  );

  return [
    ...createAndUpdateUseCaseMessagesFromDiff(useCasesDiff),
    ...createAndUpdateDataPointGroupMessagesFromDiff(dataPointGroupsDiff),
    ...createAndUpdateDataSourceMessagesFromDiff(dataSourcesDiff),
    ...addDataPointGroupToUseCaseMessagesForNewUseCases(useCasesDiff.toCreate),
    ...addDataPointGroupToUseCaseMessagesForUpdatedUseCases(
      updatedUseCasesCurrent,
      updatedUseCasesDraft,
    ),
    ...addDataSourceToDataPointGroupMessagesForNewDataPointGroups(
      dataPointGroupsDiff.toCreate,
    ),
    ...addDataSourceToDataPointGroupMessagesForUpdatedDataPointGroups(
      updatedDataPointGroupsCurrent,
      updatedDataPointGroupsDraft,
    ),
    ...deleteUseCaseMessagesFromDiff(useCasesDiff),
    ...deleteDataPointGroupMessagesFromDiff(dataPointGroupsDiff),
    ...deleteDataSourceMessagesFromDiff(dataSourcesDiff),
  ];
}

export function addSenderToMessages(messages, sender) {
  return R.map(R.assocPath(['value', 'sender'], sender), messages);
}

export default async function handleNewPublishedDraft(
  message,
  {accept, reject},
  {sendSignedMessage, cosmosFetch, log, send},
) {
  const report = NewPublishedDraft.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid NewPublishedDraft message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    log.debug(JSON.stringify(message, null, 2));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const draft = NewPublishedDraft.parse(message);

  const [
    dataSourcesResponse,
    dataPointGroupsResponse,
    useCasesResponse,
  ] = await Promise.all([
    getDataSources(cosmosFetch),
    getDataPointGroups(cosmosFetch),
    getUseCases(cosmosFetch),
  ]);

  const dataSources = parseCosmosDataSourcesResponse(dataSourcesResponse);
  const dataPointGroups = parseCosmosDataPointGroupsResponse(
    dataPointGroupsResponse,
  );
  const useCases = parseCosmosUseCasesResponse(useCasesResponse);

  const messages = createMessagesFromDraft(
    {dataSources, dataPointGroups, useCases},
    draft,
  );

  log.debug(`diff generated ${messages.length} messages for cosmos`);

  try {
    if (messages.length > 0) {
      await sendSignedMessage(
        addSenderToMessages(messages, adminData.cosmosAddress),
      );
    }
    await send(PublishedDraftSuccess.serialize(draft));
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
