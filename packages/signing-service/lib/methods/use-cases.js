import cosmosFetch from '../services/cosmos/cosmos-fetch';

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
