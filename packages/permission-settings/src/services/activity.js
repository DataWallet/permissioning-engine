// eslint-disable-next-line import/prefer-default-export
export const getActivity = async (userId, fetch) =>
  fetch(`users/${userId}/activity`).then(x => x.json());
