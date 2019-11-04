/* eslint-disable react-hooks/rules-of-hooks */

import * as R from 'ramda';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {
  NewPublishedDraft,
  PublishedDraftSuccess,
} from '@datawallet/bus-stop/lib/messages/draft';
import {send} from '@datawallet/bus-stop';
import {getDataPointGroups} from '../methods/data-point-groups';
import {getUseCases} from '../methods/use-cases';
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
import {
  adminData,
  sendSignedMessage,
} from '../services/cosmos/send-signed-message';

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

export function useCaseMessagesFromDiff(d) {
  return [
    ...R.map(MsgAddUseCase, d.toCreate),
    ...R.map(MsgUpdateUseCase, d.toUpdate),
    ...R.map(MsgRemoveUseCase, d.toDelete),
  ];
}

export const parseCosmosDataPointGroupsResponse = R.identity;

export function dataPointGroupMessagesFromDiff(d) {
  return [
    ...R.map(MsgAddDataPointGroup, d.toCreate),
    ...R.map(MsgUpdateDataPointGroup, d.toUpdate),
    ...R.map(MsgRemoveDataPointGroup, d.toDelete),
  ];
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
  const useCasesDiff = diffDraft(current.useCases, draft.useCases);
  const dataPointGroupsDiff = diffDraft(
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

export default async function handleNewPublishedDraft(
  message,
  {accept, reject},
  {cluster, log},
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

  const [dataPointGroupsResponse, useCasesResponse] = await Promise.all([
    getDataPointGroups(cluster.cosmosRestUrl),
    getUseCases(cluster.cosmosRestUrl),
  ]);

  const dataPointGroups = parseCosmosDataPointGroupsResponse(
    dataPointGroupsResponse,
  );
  const useCases = parseCosmosUseCasesResponse(useCasesResponse);

  const messages = createMessagesFromDraft({dataPointGroups, useCases}, draft);

  try {
    if (messages.length > 0) {
      await sendSignedMessage(
        addSenderToMessages(messages, adminData.cosmosAddress),
        cluster.cosmosRestUrl,
      );
    }
    await send(PublishedDraftSuccess.serialize(draft));
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
