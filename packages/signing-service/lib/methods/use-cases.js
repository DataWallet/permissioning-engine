export function getUseCases(cosmosFetch) {
  return cosmosFetch(`permissions/use-cases`);
}

export function getUseCase(cosmosFetch, useCaseId) {
  return cosmosFetch(`permissions/use-cases/${useCaseId}`);
}

export function getOptedOutUsers(cosmosFetch, useCaseId) {
  return cosmosFetch(`permissions/use-cases/${useCaseId}/opted-out-users`);
}

export function getOptedInUsers(cosmosFetch, useCaseId) {
  return cosmosFetch(`permissions/use-cases/${useCaseId}/opted-in-users`);
}
