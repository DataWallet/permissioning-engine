/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   shortDescription: string,
 *   longDescription: string,
 *   requiredMessage: string,
 *   warningMessage: string,
 *   optInByDefault: boolean,
 *   sender: string
 * }} CreateOrUpdateUseCase
 */

/**
 * @param { CreateOrUpdateUseCase } param0
 * @returns {{ type: string, value: CreateOrUpdateUseCase}}
 */
export const MsgAddUseCase = ({
  id,
  name,
  shortDescription,
  longDescription,
  requiredMessage,
  warningMessage,
  optInByDefault,
  sender,
}) => ({
  type: 'permissions/AddUseCase',
  value: {
    id,
    name,
    shortDescription,
    longDescription,
    requiredMessage,
    warningMessage,
    optInByDefault,
    sender,
  },
});

/**
 * @param { CreateOrUpdateUseCase } param0
 * @returns {{ type: string, value: CreateOrUpdateUseCase }}
 */
export const MsgUpdateUseCase = ({
  id,
  name,
  shortDescription,
  longDescription,
  requiredMessage,
  warningMessage,
  optInByDefault,
  sender,
}) => ({
  type: 'permissions/UpdateUseCase',
  value: {
    id,
    name,
    shortDescription,
    longDescription,
    requiredMessage,
    warningMessage,
    optInByDefault,
    sender,
  },
});

/**
 * @typedef {{ id: string, sender: string }} MsgRemoveUseCaseBody
 * @param { MsgRemoveUseCaseBody } param0
 * @returns {{ type: string, value: MsgRemoveUseCaseBody}}
 */
export const MsgRemoveUseCase = ({id, sender}) => ({
  type: 'permissions/RemoveUseCase',
  value: {
    id,
    sender,
  },
});

/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   description: string,
 *   sender: string
 * }} CreateOrUpdateDataPointGroup
 */

/**
 * @param { CreateOrUpdateDataPointGroup } param0
 * @returns {{ type: string, value: CreateOrUpdateDataPointGroup }}
 */
export const MsgAddDataPointGroup = ({id, name, description, sender}) => ({
  type: 'permissions/AddDataPointGroup',
  value: {
    id,
    name,
    description,
    sender,
  },
});

/**
 * @param { CreateOrUpdateDataPointGroup } param0
 * @returns {{ type: string, value: CreateOrUpdateDataPointGroup }}
 */
export const MsgUpdateDataPointGroup = ({id, name, description, sender}) => ({
  type: 'permissions/UpdateDataPointGroup',
  value: {
    id,
    name,
    description,
    sender,
  },
});

/**
 * @typedef {{ id: string, sender: string }} MsgRemoveDataPointGroupBody
 * @param { MsgRemoveDataPointGroupBody } param0
 * @returns {{ type: string, value: MsgRemoveDataPointGroupBody}}
 */
export const MsgRemoveDataPointGroup = ({id, sender}) => ({
  type: 'permissions/RemoveDataPointGroup',
  value: {
    id,
    sender,
  },
});

/**
 * @typedef {{ useCaseId: string, dataPointGroupId: string, sender: string }} MsgAddDataPointGroupToUseCaseBody
 * @param { MsgAddDataPointGroupToUseCaseBody } param0
 * @returns {{ type: string, value: MsgAddDataPointGroupToUseCaseBody}}
 */
export const MsgAddDataPointGroupToUseCase = ({
  useCaseId,
  dataPointGroupId,
  sender,
}) => ({
  type: 'permissions/AddDataPointGroupToUseCase',
  value: {
    useCaseId,
    dataPointGroupId,
    sender,
  },
});

/**
 * @typedef {{ useCaseId: string, dataPointGroupId: string, sender: string }} MsgRemoveDataPointGroupFromUseCaseBody
 * @param { MsgRemoveDataPointGroupFromUseCaseBody } param0
 * @returns {{ type: string, value: MsgRemoveDataPointGroupFromUseCaseBody}}
 */
export const MsgRemoveDataPointGroupFromUseCase = ({
  useCaseId,
  dataPointGroupId,
  sender,
}) => ({
  type: 'permissions/RemoveDataPointGroupFromUseCase',
  value: {
    useCaseId,
    dataPointGroupId,
    sender,
  },
});

/**
 * @typedef {{ user: string, useCaseId: string, sender: string }} MsgOptInToUseCaseBody
 * @param { MsgOptInToUseCaseBody } param0
 * @returns {{ type: string, value: MsgOptInToUseCaseBody}}
 */
export const MsgOptInToUseCase = ({user, useCaseId, sender}) => ({
  type: 'permissions/OptInToUseCase',
  value: {
    user,
    useCaseId,
    sender,
  },
});

/**
 * @typedef {{ user: string, useCaseId: string, sender: string }} MsgOptOutFromUseCaseBody
 * @param { MsgOptOutFromUseCaseBody } param0
 * @returns {{ type: string, value: MsgOptOutFromUseCaseBody}}
 */
export const MsgOptOutFromUseCase = ({user, useCaseId, sender}) => ({
  type: 'permissions/OptOutFromUseCase',
  value: {
    user,
    useCaseId,
    sender,
  },
});

/**
 * @typedef {{ user: string, address: string, disabled: boolean, sender: string }} MsgSetUserIdentityBody
 * @param { MsgSetUserIdentityBody } param0
 * @returns {{ type: string, value: MsgSetUserIdentityBody}}
 */
export const MsgSetUserIdentity = ({user, address, disabled, sender}) => ({
  type: 'identity/SetUserIdentity',
  value: {
    user,
    address,
    disabled,
    sender,
  },
});

/**
 * @typedef {{ user: string, dataPointGroupRequestId: string, dataPointGroupIds: string[], action: string, sender: string }} MsgAddDataPointGroupRequestToUserBody
 * @param { MsgAddDataPointGroupRequestToUserBody } param0
 * @returns {{ type: string, value: MsgAddDataPointGroupRequestToUserBody}}
 */
export const MsgAddDataPointGroupRequestToUser = ({
  user,
  dataPointGroupRequestId,
  dataPointGroupIds,
  action,
  sender,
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

/**
 * @typedef {{ user: string, dataPointGroupRequestId: string, status: string, error: string, sender: string }} MsgUpdateUserDataPointGroupRequestBody
 * @param { MsgUpdateUserDataPointGroupRequestBody } param0
 * @returns {{ type: string, value: MsgUpdateUserDataPointGroupRequestBody}}
 */
export const MsgUpdateUserDataPointGroupRequest = ({
  user,
  dataPointGroupRequestId,
  status,
  error,
  sender,
}) => ({
  type: 'permissions/UpdateUserDataPointGroupRequest',
  value: {
    user,
    dataPointGroupRequestId,
    status,
    error,
    sender,
  },
});

/**
 * @typedef {{ name: string, description: string, sender: string }} MsgCreateRoleBody
 * @param { MsgCreateRoleBody } param0
 * @returns {{ type: string, value: MsgCreateRoleBody}}
 */
export const MsgCreateRole = ({name, description, sender}) => ({
  type: 'rbac/CreateRole',
  value: {
    name,
    description,
    sender,
  },
});

/**
 * @typedef {{ role: string, account: string, sender: string }} MsgAddAccountToRoleBody
 * @param { MsgAddAccountToRoleBody } param0
 * @returns {{ type: string, value: MsgAddAccountToRoleBody}}
 */
export const MsgAddAccountToRole = ({role, account, sender}) => ({
  type: 'rbac/AddAccountToRole',
  value: {
    role,
    account,
    sender,
  },
});

/**
 * @typedef {{ id: string, name: string, description: string, sender: string }} MsgAddDataSourceBody
 * @param { MsgAddDataSourceBody } param0
 * @returns {{ type: string, value: MsgAddDataSourceBody}}
 */
export const MsgAddDataSource = ({id, name, description, sender}) => ({
  type: 'permissions/AddDataSource',
  value: {
    id,
    name,
    description,
    sender,
  },
});

/**
 * @typedef {{ id: string, name: string, description: string, sender: string }} MsgUpdateDataSourceBody
 * @param { MsgUpdateDataSourceBody } param0
 * @returns {{ type: string, value: MsgUpdateDataSourceBody}}
 */
export const MsgUpdateDataSource = ({id, name, description, sender}) => ({
  type: 'permissions/UpdateDataSource',
  value: {
    id,
    name,
    description,
    sender,
  },
});

/**
 * @typedef {{ id: string, sender: string }} MsgRemoveDataSourceBody
 * @param { MsgRemoveDataSourceBody } param0
 * @returns {{ type: string, value: MsgRemoveDataSourceBody}}
 */
export const MsgRemoveDataSource = ({id, sender}) => ({
  type: 'permissions/RemoveDataSource',
  value: {
    id,
    sender,
  },
});

/**
 * @typedef {{ dataPointGroupId: string, dataSourceId: string, sender: string }} MsgAddDataSourceToDataPointGroupBody
 * @param { MsgAddDataSourceToDataPointGroupBody } param0
 * @returns {{ type: string, value: MsgAddDataSourceToDataPointGroupBody}}
 */
export const MsgAddDataSourceToDataPointGroup = ({
  dataPointGroupId,
  dataSourceId,
  sender,
}) => ({
  type: 'permissions/AddDataSourceToDataPointGroup',
  value: {
    dataPointGroupId,
    dataSourceId,
    sender,
  },
});

/**
 * @typedef {{ dataPointGroupId: string, dataSourceId: string, sender: string }} MsgRemoveDataSourceFromDataPointGroupBody
 * @param { MsgRemoveDataSourceFromDataPointGroupBody } param0
 * @returns {{ type: string, value: MsgRemoveDataSourceFromDataPointGroupBody}}
 */
export const MsgRemoveDataSourceFromDataPointGroup = ({
  dataPointGroupId,
  dataSourceId,
  sender,
}) => ({
  type: 'permissions/RemoveDataSourceFromDataPointGroup',
  value: {
    dataPointGroupId,
    dataSourceId,
    sender,
  },
});
