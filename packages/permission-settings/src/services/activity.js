// eslint-disable-next-line import/prefer-default-export
export const getActivity = async (userId, fetch) =>
  fetch(`activity/${userId}`).then(x => x.json());
