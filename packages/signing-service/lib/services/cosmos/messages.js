export const MsgAddUseCase = ({useCase, sender}) => ({
  type: 'permissions/AddUseCase',
  value: {
    useCase,
    sender,
  },
});

export const MsgUpdateUseCase = ({useCase, sender}) => ({
  type: 'permissions/UpdateUseCase',
  value: {
    useCase,
    sender,
  },
});

export const MsgAddDataPointGroup = ({dataPointGroup, sender}) => ({
  type: 'permissions/AddDataPointGroup',
  value: {
    dataPointGroup,
    sender,
  },
});

export const MsgUpdateDataPointGroup = ({dataPointGroup, sender}) => ({
  type: 'permissions/UpdateDataPointGroup',
  value: {
    dataPointGroup,
    sender,
  },
});

export const MsgSetDataPointGroupsInUseCase = ({
  useCaseId,
  dataPointGroupIds,
  sender,
}) => ({
  type: 'permissions/SetDataPointGroupsInUseCase',
  value: {
    useCaseId,
    dataPointGroupIds,
    sender,
  },
});

export const MsgAddDataPointGroupsToUseCases = ({requests, sender}) => ({
  type: 'permissions/AddDataPointGroupsToUseCases',
  value: {
    requests,
    sender,
  },
});

export const MsgOptInToUseCase = ({user, useCaseId, sender}) => ({
  type: 'permissions/OptInToUseCase',
  value: {
    user,
    useCaseId,
    sender,
  },
});

export const MsgOptOutFromUseCase = ({user, useCaseId, sender}) => ({
  type: 'permissions/OptOutFromUseCase',
  value: {
    user,
    useCaseId,
    sender,
  },
});

export const MsgSetUserIdentity = ({user, address, disabled, sender}) => ({
  type: 'identity/SetUserIdentity',
  value: {
    user,
    address,
    disabled,
    sender,
  },
});

export const MsgAddDataPointGroupRequestToUser = ({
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

export const MsgUpdateUserDataPointRequestGroup = ({
  user,
  dataPointGroupRequestId,
  status,
  sender,
}) => ({
  type: 'permissions/UpdateUserDataPointGroupRequest',
  value: {
    user,
    dataPointGroupRequestId,
    status,
    sender,
  },
});

export const MsgCreateRole = ({name, description, sender}) => ({
  type: 'rbac/CreateRole',
  value: {
    name,
    description,
    sender,
  },
});

export const MsgAddAccountToRole = ({role, account, sender}) => ({
  type: 'rbac/AddAccountToRole',
  value: {
    role,
    account,
    sender,
  },
});
