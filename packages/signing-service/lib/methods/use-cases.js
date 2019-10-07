import omit from 'lodash/omit';
import cosmosFetch from '../services/cosmos/cosmos-fetch';

import sendSignedMessage, {
  adminData,
} from '../services/cosmos/send-signed-message';

import {
  MsgAddUseCases,
  MsgAddDataPointGroupsToUseCases,
} from '../services/cosmos/messages';

export function getUseCases() {
  return cosmosFetch(`permissions/use-cases`);
}

export function getUseCase(useCaseId) {
  return cosmosFetch(`permissions/use-cases/${useCaseId}`);
}

export function getOptedOutUsers(useCaseId) {
  return cosmosFetch(`permissions/use-cases/${useCaseId}/opted-out-users`);
}

export function getOptedInUsers(useCaseId) {
  return cosmosFetch(`permissions/use-cases/${useCaseId}/opted-in-users`);
}

export async function addUseCases(useCases) {
  const message = MsgAddUseCases({
    useCases: useCases.map(uc => omit(uc, ['id', 'dataPointsIds'])),
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(message);
}

export async function addDataPointGroupsToUseCases(requests) {
  await sendSignedMessage(
    MsgAddDataPointGroupsToUseCases({
      requests,
      sender: adminData.cosmosAddress,
    }),
  );
}
