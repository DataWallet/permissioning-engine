/* eslint-disable react-hooks/rules-of-hooks */

import * as R from 'ramda';
// import {NewPublishedDraft} from '@datawallet/bus-stop/lib/messages/draft';
// import {getDataPointGroups} from '../methods/data-point-groups';
// import {getUseCases} from '../methods/use-cases';
import {
  MsgUpdateDataPointGroup,
  MsgAddUseCase,
  MsgUpdateUseCase,
  MsgAddDataPointGroup,
  MsgRemoveUseCase,
  MsgRemoveDataPointGroup,
  MsgAddDataPointGroupToUseCase,
  MsgRemoveDataPointGroupFromUseCase,
} from '../services/cosmos/messages';
// import {adminData} from '../services/cosmos/send-signed-message';

function parseCosmosUseCase({useCase, dataPointGroups}) {
  return {
    ...useCase,
    dataPointGroups,
  };
}

export function parseCosmosUseCasesResponse({result: {useCases}}) {
  return useCases.map(parseCosmosUseCase);
}

export function diffIds(current, draft) {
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

export function useCaseMessagesFromDiff(d) {
  return [
    ...R.map(MsgAddUseCase, d.toCreate),
    ...R.map(MsgUpdateUseCase, d.toUpdate),
    ...R.map(MsgRemoveUseCase, d.toDelete),
  ];
}

export function createMessagesForUseCases(current, draft) {
  const diffed = diffIds(current, draft);
  return useCaseMessagesFromDiff(diffed);
}

export const parseCosmosDataPointGroupsResponse = ({result}) => result;

export function dataPointGroupMessagesFromDiff(d) {
  return [
    ...R.map(MsgAddDataPointGroup, d.toCreate),
    ...R.map(MsgUpdateDataPointGroup, d.toUpdate),
    ...R.map(MsgRemoveDataPointGroup, d.toDelete),
  ];
}

export function createMessagesForDataPointGroups(current, draft) {
  const diffed = diffIds(current, draft);
  return dataPointGroupMessagesFromDiff(diffed);
}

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
  const useCasesDiff = diffIds(current.useCases, draft.useCases);
  const dataPointGroupsDiff = diffIds(
    current.dataPointGroups,
    draft.dataPointGroups,
  );

  const updatedUseCasesDraft = useCasesDiff.toUpdate;
  const updatedUseCasesCurrent = selectCurrentRecordsInDraft(
    current.useCases,
    updatedUseCasesDraft,
  );

  return [
    ...useCaseMessagesFromDiff(useCasesDiff),
    ...dataPointGroupMessagesFromDiff(dataPointGroupsDiff),
    ...addDataPointGroupToUseCaseMessagesForNewUseCases(useCasesDiff.toCreate),
    ...addDataPointGroupToUseCaseMessagesForUpdatedUseCases(
      updatedUseCasesCurrent,
      updatedUseCasesDraft,
    ),
  ];
}

export function addSenderToMessages(messages, sender) {
  return R.map(R.assocPath(['value', 'sender'], sender), messages);
}

// export default async function handleNewPublishedDraft(message, {accept}) {
//   const draft = NewPublishedDraft.parse(message);
// const [dataPointGroups, useCases] = await Promise.all([
//   getDataPointGroups(),
//   getUseCases(),
// ]);

// const msgs = [
//   addDatapointGroupsMsg,
//   ...updateDataPointGroupMsgs,
//   ...addUseCasesMsg,
//   ...updateUseCaseMsgs,
//   // TODO delete
// ].map(msg => ({
//   ...msg,
//   value: {
//     ...msg.value,
//     sender: adminData.cosmosAddress,
//   },
// }));

// // TODO send tx

// accept();
// }
