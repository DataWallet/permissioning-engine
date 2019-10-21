import cosmosFetch from '../services/cosmos/cosmos-fetch';

export function getUseCases(clusterUrl) {
  return cosmosFetch(clusterUrl, `permissions/use-cases`);
}

export function getUseCase(clusterUrl, useCaseId) {
  return cosmosFetch(clusterUrl, `permissions/use-cases/${useCaseId}`);
}

export function getOptedOutUsers(clusterUrl, useCaseId) {
  return cosmosFetch(
    clusterUrl,
    `permissions/use-cases/${useCaseId}/opted-out-users`,
  );
}

export function getOptedInUsers(clusterUrl, useCaseId) {
  return cosmosFetch(
    clusterUrl,
    `permissions/use-cases/${useCaseId}/opted-in-users`,
  );
}
