/**
 * @typedef {{ id: string, name: string, shortDescription: string, longDescription: string, required: string, warning: string. optInByDefault: bool }} UseCase
 * @typedef {{ useCases: UseCase[], sender: string }} MsgAddUseCasesBody
 * @param { MsgAddUseCasesBody } param0
 * @returns {{ type: string, value: MsgAddUseCasesBody}}
 */
export const MsgAddUseCases = ({useCases, sender}) => ({
  type: 'permissions/AddUseCases',
  value: {
    useCases,
    sender,
  },
});

/**
 * @typedef {{ id: string, name: string, description: string }} DataPointGroup
 * @typedef {{ dataPointGroups: DataPointGroup[], sender: string }} MsgAddDataPointGroupsBody
 * @param { MsgAddDataPointGroupsBody } param0
 * @returns {{ type: string, value: MsgAddDataPointGroupsBody}}
 */
export const MsgAddDataPointGroups = ({dataPointGroups, sender}) => ({
  type: 'permissions/AddDataPointGroups',
  value: {
    dataPointGroups,
    sender,
  },
});

/**
 * @typedef {{ useCaseId: string, dataPointGroupId: string }} Request
 * @typedef {{ requests: Request[], sender: string }} MsgAddDataPointGroupsToUseCasesBody
 * @param { MsgAddDataPointGroupsToUseCasesBody } param0
 * @returns {{ type: string, value: MsgAddDataPointGroupsToUseCasesBody}}
 */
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
