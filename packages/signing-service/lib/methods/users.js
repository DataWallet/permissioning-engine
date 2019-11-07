import debugConfig from 'debug';
import {v4} from 'uuid';

import {
  adminData,
  sendSignedMessage,
} from '../services/cosmos/send-signed-message';
import {
  MsgAddDataPointGroupRequestToUser,
  MsgOptInToUseCase,
  MsgOptOutFromUseCase,
} from '../services/cosmos/messages';
import cosmosFetch from '../services/cosmos/cosmos-fetch';
import {getOrGenerateWallet, persistWallet} from '../services/cosmos/wallets';

const debug = debugConfig('signing-service:app');

export async function addDataPointGroupRequestToUser(
  userId,
  companyId,
  dataPointGroupIds,
  action,
  opts,
) {
  const wallet = await getOrGenerateWallet(userId);

  if (wallet.notPersisted) {
    await persistWallet(userId, companyId, wallet);
  }
  const dataPointGroupRequestId = v4();
  const cosmosAction = MsgAddDataPointGroupRequestToUser({
    action,
    dataPointGroupIds,
    dataPointGroupRequestId,
    sender: adminData.cosmosAddress, // TODO: Receive a senderId and look for this Cosmos address in the DB
    user: userId,
  });
  return sendSignedMessage(cosmosAction, wallet, opts.cosmosRestUrl);
}

export async function getUserChoices(userId) {
  let choices = [];
  try {
    const response = await cosmosFetch(`permissions/users/${userId}/choices`);
    if (response.choices) {
      choices = response.choices;
    }
  } catch (e) {
    debug(e);
  }
  return choices;
}

export async function optOutFromUseCases(user, useCaseIds, opts) {
  const wallet = await getOrGenerateWallet(user);
  if (wallet.notPersisted) {
    await persistWallet(user, wallet);
  }
  const actions = useCaseIds.map(useCaseId =>
    MsgOptOutFromUseCase({
      user,
      useCaseId,
      sender: wallet.cosmosAddress,
    }),
  );
  return sendSignedMessage(actions, wallet, opts.cosmosRestUrl);
}

export async function optInToUseCases(user, useCaseIds) {
  const wallet = await getOrGenerateWallet(user);
  if (wallet.notPersisted) {
    await persistWallet(user, wallet);
  }
  const actions = useCaseIds.map(useCaseId =>
    MsgOptInToUseCase({
      user,
      useCaseId,
      sender: wallet.cosmosAddress,
    }),
  );
  return sendSignedMessage(actions, wallet);
}
