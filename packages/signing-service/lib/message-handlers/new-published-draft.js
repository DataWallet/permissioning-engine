import {NewPublishedDraft} from '@datawallet/bus-stop/lib/messages/draft';
import {getDataPointGroups} from '../methods/data-point-groups';
import {getUseCases} from '../methods/use-cases';
import {
  MsgUpdateDataPointGroup,
  MsgAddUseCase,
  MsgUpdateUseCase,
  MsgSetDataPointGroupsInUseCase,
  MsgAddDataPointGroup,
} from '../services/cosmos/messages';
import {adminData} from '../services/cosmos/send-signed-message';

/**
 * @returns {{current: string[], create: string[], del: string[]}}
 */
export const diff = (draft, current) => ({
  update: draft
    .filter(dg => current.find(cdg => cdg.id === dg.id))
    .map(({id}) => id),
  create: draft
    .filter(dg => !current.find(cdg => cdg.id === dg.id))
    .map(({id}) => id),
  del: current
    .filter(cdg => !draft.find(dg => cdg.id === dg.id))
    .map(({id}) => id),
});

export function addDataPointGroupsFromDiff(dataPointGroups, create) {
  return create
    .map(aid => dataPointGroups.find(({id}) => aid === id))
    .filter(Boolean)
    .map(dg =>
      MsgAddDataPointGroup({
        dataPointGroup: {
          id: dg.id,
          name: dg.title,
          description: dg.description,
        },
      }),
    );
}

export function updateDataPointGroupsFromDiff(dataPointGroups, update) {
  return update
    .map(uid => dataPointGroups.find(({id}) => uid === id))
    .filter(Boolean)
    .map(dg =>
      MsgUpdateDataPointGroup({
        dataPointGroup: {
          id: dg.id,
          name: dg.title,
          description: dg.description,
        },
      }),
    );
}

export function addUseCasesFromDiff(useCases, create) {
  return create
    .map(aid => useCases.find(({id}) => aid === id))
    .filter(Boolean)
    .map(uc =>
      MsgAddUseCase({
        useCase: {
          id: uc.id,
          name: uc.title,
          shortDescription: uc.shortDescription,
          longDescription: uc.longDescription,
          required: true, // TODO
          warning: uc.warningMessage,
          optInByDefault: uc.defaultSetting,
        },
      }),
    );
}

export function updateUseCasesFromDiff(useCases, update) {
  return update
    .map(uid => useCases.find(({id}) => uid === id))
    .filter(Boolean)
    .map(uc =>
      MsgUpdateUseCase({
        useCase: {
          id: uc.id,
          name: uc.title,
          shortDescription: uc.shortDescription,
          longDescription: uc.longDescription,
          required: true, // TODO
          warning: uc.warningMessage,
          optInByDefault: uc.defaultSetting,
        },
      }),
    );
}

export function setUseCaseDataPointGroupsFromDraft(useCases) {
  return useCases.map(uc =>
    MsgSetDataPointGroupsInUseCase({
      useCaseId: uc.id,
      dataPointGroupIds: uc.dataPointGroups.map(({id}) => id),
    }),
  );
}

export default async function handleNewPublishedDraft(message, {accept}) {
  const draft = NewPublishedDraft.parse(message);
  const [dataPointGroups, useCases] = await Promise.all([
    getDataPointGroups(),
    getUseCases(),
  ]);

  const dataPointGroupsDiff = diff(draft.dataPointGroups, dataPointGroups);
  const addDatapointGroupsMsg = addDataPointGroupsFromDiff(
    draft.dataPointGroups,
    dataPointGroupsDiff.create,
  );
  const updateDataPointGroupMsgs = updateDataPointGroupsFromDiff(
    draft.dataPointGroups,
    dataPointGroupsDiff.update,
  );

  const useCasesDiff = diff(draft.useCases, useCases);
  const addUseCasesMsg = addUseCasesFromDiff(
    draft.useCases,
    useCasesDiff.create,
  );
  const updateUseCaseMsgs = updateUseCasesFromDiff(
    draft.useCases,
    useCasesDiff.update,
  );

  const setUseCaseDataPointGroupsMsgs = setUseCaseDataPointGroupsFromDraft(
    draft.useCases,
  );

  const msgs = [
    addDatapointGroupsMsg,
    ...updateDataPointGroupMsgs,
    ...addUseCasesMsg,
    ...updateUseCaseMsgs,
    ...setUseCaseDataPointGroupsMsgs,
    // TODO delete
  ].map(msg => ({
    ...msg,
    value: {
      ...msg.value,
      sender: adminData.cosmosAddress,
    },
  }));

  // TODO send tx

  accept(msgs);
}
