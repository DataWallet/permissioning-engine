export const addUseCase = ({
  name,
  shortDescription,
  longDescription,
  required,
  warning,
  sender,
}) => ({
  type: 'permissions/AddUseCase',
  value: {
    name,
    shortDescription,
    longDescription,
    required,
    warning,
    sender,
  },
});

export const addDataPointGroup = ({name, description, sender}) => ({
  type: 'permissions/AddDataPointGroup',
  value: {
    name,
    description,
    sender,
  },
});

export const addDataPointGroupToUseCase = ({
  dataPointGroupId,
  useCaseId,
  sender,
}) => ({
  type: 'permissions/AddDataPointGroupToUseCase',
  value: {
    dataPointGroupId,
    useCaseId,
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
