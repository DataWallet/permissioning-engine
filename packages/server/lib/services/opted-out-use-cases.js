import {addOptedOutUseCaseToUser} from './cosmos/msgs';
import {addItem as trackActivity} from './user-activity-storage';
import sendSignedMessage, {adminData} from './cosmos/send-signed-msg';
import {getUseCases} from '../routes/use-cases';
import * as config from '../config';
import STATUSES from '../statuses';

export async function getOptedOutUseCases(user) {
  const response = await fetch(
    `${config.cosmosRestUrl}/permissions/users/${user}/opted-out-use-cases`,
  )
    .then(cosmosRes => cosmosRes.json())
    .then(json => (!json ? [] : json));
  return response;
}

export async function optOutFromUseCases(user, useCaseIds) {
  const actions = useCaseIds.map(useCaseId =>
    addOptedOutUseCaseToUser({
      useCaseId,
      user,
      sender: adminData.cosmosAddress,
    }),
  );

  const hash = await sendSignedMessage(actions);
  return hash;
}

export async function trackOptedOutUseCases(useCaseIds, hash, user) {
  await Promise.all(
    useCaseIds.map(async useCaseId => {
      const {useCase} = await fetch(
        `${config.cosmosRestUrl}/permissions/use-cases/${useCaseId}`,
      ).then(x => x.json());

      trackActivity(user, {
        useCase: useCase.name,
        useCaseId,
        txHash: hash,
        status: STATUSES.OPT_OUT,
        sender: adminData.cosmosAddress,
      });
    }),
  );
}

export async function optOutFromOptedInUseCasesIncludingDataPoints(
  user,
  dataPointGroupIds,
) {
  const useCasesResponse = await getUseCases();
  const {useCases} = useCasesResponse;
  const optedOutuseCases = await getOptedOutUseCases(user);
  const optedInUseCases = useCases.filter(
    e => !optedOutuseCases.includes(e.id),
  );
  const useCasesToOptOutFrom = optedInUseCases
    .filter(e =>
      e.dataPointGroups.map(d => d.id).some(v => dataPointGroupIds.includes(v)),
    )
    .map(x => x.id);
  const hash = await optOutFromUseCases(user, useCasesToOptOutFrom);
  await trackOptedOutUseCases(useCasesToOptOutFrom, hash, user);
}
