export const addUseCases = ({useCases, sender}) => ({
  type: 'permissions/AddUseCases',
  value: {
    useCases,
    sender,
  },
});

export const addDataPointGroups = ({dataPointGroups, sender}) => ({
  type: 'permissions/AddDataPointGroups',
  value: {
    dataPointGroups,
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

export const addOptedOutUseCaseToUser = ({useCaseId, user, sender}) => ({
  type: 'permissions/AddOptedOutUseCaseToUser',
  value: {
    useCaseId,
    user,
    sender,
  },
});

export const removeOptedOutUseCaseFromUser = ({useCaseId, user, sender}) => ({
  type: 'permissions/RemoveOptedOutUseCaseFromUser',
  value: {
    useCaseId,
    user,
    sender,
  },
});

export const setUserIdentity = ({user, address, disabled, sender}) => ({
  type: 'identity/SetUserIdentity',
  value: {
    user,
    address,
    disabled,
    sender,
  },
});

export const addDataPointGroupRequestToUser = ({
  action,
  dataPointGroupIds,
  dataPointGroupRequestId,
  sender,
  user,
}) => ({
  type: 'permissions/AddDataPointGroupRequestToUser',
  value: {
    action,
    dataPointGroupIds,
    dataPointGroupRequestId,
    sender,
    user,
  },
});

export const updateUserDataPointRequestGroup = ({
  user,
  dataPointGroupId,
  dataPointGroupRequestId,
  status,
  sender,
}) => ({
  type: 'permissions/UpdateUserDataPointGroupRequest',
  value: {
    user,
    dataPointGroupId,
    dataPointGroupRequestId,
    status,
    sender,
  },
});

export const createRole = ({name, description, sender}) => ({
  type: 'rbac/CreateRole',
  value: {
    name,
    description,
    sender,
  },
});

export const addAccountToRole = ({role, account, sender}) => ({
  type: 'rbac/AddAccountToRole',
  value: {
    role,
    account,
    sender,
  },
});
