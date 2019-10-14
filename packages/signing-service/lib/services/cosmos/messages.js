export const MsgAddUseCases = ({useCases, sender}) => ({
  type: 'permissions/AddUseCases',
  value: {
    useCases,
    sender,
  },
});

export const MsgAddDataPointGroups = ({dataPointGroups, sender}) => ({
  type: 'permissions/AddDataPointGroups',
  value: {
    dataPointGroups,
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

// todo: shouldn't we have the link here??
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
