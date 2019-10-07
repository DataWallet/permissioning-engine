export const addUseCases = ({useCases, sender}) => ({
  type: 'permissions/AddUseCases',
  value: {
    useCases,
    sender,
  },
});

export const addDataPointGroupsToUseCases = ({requests, sender}) => ({
  type: 'permissions/AddDataPointGroupsToUseCases',
  value: {
    requests,
    sender,
  },
});
