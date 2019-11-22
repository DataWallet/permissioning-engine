/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   shortDescription: string,
 *   longDescription: string,
 *   requiredMessage: string,
 *   warningMessage: string,
 *   optInByDefault: boolean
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
  },
});

/**
 * @typedef {{ id: string }} MsgRemoveUseCaseBody
 * @param { MsgRemoveUseCaseBody } param0
 * @returns {{ type: string, value: MsgRemoveUseCaseBody}}
 */
export const MsgRemoveUseCase = ({id}) => ({
  type: 'permissions/RemoveUseCase',
  value: {
    id,
  },
});

/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   description: string,
 * }} CreateOrUpdateDataPointGroup
 */

/**
 * @param { CreateOrUpdateDataPointGroup } param0
 * @returns {{ type: string, value: CreateOrUpdateDataPointGroup }}
 */
export const MsgAddDataPointGroup = ({id, name, description}) => ({
  type: 'permissions/AddDataPointGroup',
  value: {
    id,
    name,
    description,
  },
});

/**
 * @param { CreateOrUpdateDataPointGroup } param0
 * @returns {{ type: string, value: CreateOrUpdateDataPointGroup }}
 */
export const MsgUpdateDataPointGroup = ({id, name, description}) => ({
  type: 'permissions/UpdateDataPointGroup',
  value: {
    id,
    name,
    description,
  },
});

/**
 * @typedef {{ id: string }} MsgRemoveDataPointGroupBody
 * @param { MsgRemoveDataPointGroupBody } param0
 * @returns {{ type: string, value: MsgRemoveDataPointGroupBody}}
 */
export const MsgRemoveDataPointGroup = ({id}) => ({
  type: 'permissions/RemoveDataPointGroup',
  value: {
    id,
  },
});

/**
 * @typedef {{ useCaseId: string, dataPointGroupId: string }} MsgAddDataPointGroupToUseCaseBody
 * @param { MsgAddDataPointGroupToUseCaseBody } param0
 * @returns {{ type: string, value: MsgAddDataPointGroupToUseCaseBody}}
 */
export const MsgAddDataPointGroupToUseCase = ({
  useCaseId,
  dataPointGroupId,
}) => ({
  type: 'permissions/AddDataPointGroupToUseCase',
  value: {
    useCaseId,
    dataPointGroupId,
  },
});

/**
 * @typedef {{ useCaseId: string, dataPointGroupId: string }} MsgRemoveDataPointGroupFromUseCaseBody
 * @param { MsgRemoveDataPointGroupFromUseCaseBody } param0
 * @returns {{ type: string, value: MsgRemoveDataPointGroupFromUseCaseBody}}
 */
export const MsgRemoveDataPointGroupFromUseCase = ({
  useCaseId,
  dataPointGroupId,
}) => ({
  type: 'permissions/RemoveDataPointGroupFromUseCase',
  value: {
    useCaseId,
    dataPointGroupId,
  },
});

/**
 * @typedef {{ user: string, useCaseId: string }} MsgOptInToUseCaseBody
 * @param { MsgOptInToUseCaseBody } param0
 * @returns {{ type: string, value: MsgOptInToUseCaseBody}}
 */
export const MsgOptInToUseCase = ({user, useCaseId}) => ({
  type: 'permissions/OptInToUseCase',
  value: {
    user,
    useCaseId,
  },
});

/**
 * @typedef {{ user: string, useCaseId: string }} MsgOptOutFromUseCaseBody
 * @param { MsgOptOutFromUseCaseBody } param0
 * @returns {{ type: string, value: MsgOptOutFromUseCaseBody}}
 */
export const MsgOptOutFromUseCase = ({user, useCaseId}) => ({
  type: 'permissions/OptOutFromUseCase',
  value: {
    user,
    useCaseId,
  },
});

/**
 * @typedef {{ user: string, address: string, disabled: boolean }} MsgSetUserIdentityBody
 * @param { MsgSetUserIdentityBody } param0
 * @returns {{ type: string, value: MsgSetUserIdentityBody}}
 */
export const MsgSetUserIdentity = ({user, address, disabled}) => ({
  type: 'identity/SetUserIdentity',
  value: {
    user,
    address,
    disabled,
  },
});

/**
 * @typedef {{ userId: string }} MsgSetDefaultChoices
 * @param { MsgSetDefaultChoices } param0
 * @returns {{ type: string, value: MsgSetDefaultChoices }}
 */
export const MsgSetDefaultChoices = ({userId}) => ({
  type: 'permissions/SetDefaultChoices',
  value: {
    userId,
  },
});

/**
 * @typedef {{ user: string, dataPointGroupRequestId: string, dataPointGroupIds: string[], action: string }} MsgAddDataPointGroupRequestToUserBody
 * @param { MsgAddDataPointGroupRequestToUserBody } param0
 * @returns {{ type: string, value: MsgAddDataPointGroupRequestToUserBody}}
 */
export const MsgAddDataPointGroupRequestToUser = ({
  user,
  dataPointGroupRequestId,
  dataPointGroupIds,
  action,
}) => ({
  type: 'permissions/AddDataPointGroupRequestToUser',
  value: {
    action,
    dataPointGroupIds,
    dataPointGroupRequestId,
    user,
  },
});

/**
 * @typedef {{ user: string, dataPointGroupRequestId: string, status: string, error: string }} MsgUpdateUserDataPointGroupRequestBody
 * @param { MsgUpdateUserDataPointGroupRequestBody } param0
 * @returns {{ type: string, value: MsgUpdateUserDataPointGroupRequestBody}}
 */
export const MsgUpdateUserDataPointGroupRequest = ({
  user,
  dataPointGroupRequestId,
  status,
  error,
}) => ({
  type: 'permissions/UpdateUserDataPointGroupRequest',
  value: {
    user,
    dataPointGroupRequestId,
    status,
    error: error || '',
  },
});

/**
 * @typedef {{ name: string, description: string }} MsgCreateRoleBody
 * @param { MsgCreateRoleBody } param0
 * @returns {{ type: string, value: MsgCreateRoleBody}}
 */
export const MsgCreateRole = ({name, description}) => ({
  type: 'rbac/CreateRole',
  value: {
    name,
    description,
  },
});

/**
 * @typedef {{ role: string, account: string, companyID: string }} MsgAddAccountToRoleBody
 * @param { MsgAddAccountToRoleBody } param0
 * @returns {{ type: string, value: MsgAddAccountToRoleBody}}
 */
export const MsgAddAccountToRole = ({role, account, companyID}) => ({
  type: 'rbac/AddAccountToRole',
  value: {
    role,
    account,
    companyID,
  },
});

/**
 * @typedef {{ role: string, account: string, companyID: string }} MsgRemoveAccountFromRoleBody
 * @param { MsgRemoveAccountFromRoleBody } param0
 * @returns {{ type: string, value: MsgRemoveAccountFromRoleBody}}
 */
export const MsgRemoveAccountFromRole = ({role, account, companyID}) => ({
  type: 'rbac/RemoveAccountFromRole',
  value: {
    role,
    account,
    companyID,
  },
});

/**
 * @typedef {{ id: string, name: string, description: string }} MsgAddDataSourceBody
 * @param { MsgAddDataSourceBody } param0
 * @returns {{ type: string, value: MsgAddDataSourceBody}}
 */
export const MsgAddDataSource = ({id, name, description}) => ({
  type: 'permissions/AddDataSource',
  value: {
    id,
    name,
    description,
  },
});

/**
 * @typedef {{ id: string, name: string, description: string }} MsgUpdateDataSourceBody
 * @param { MsgUpdateDataSourceBody } param0
 * @returns {{ type: string, value: MsgUpdateDataSourceBody}}
 */
export const MsgUpdateDataSource = ({id, name, description}) => ({
  type: 'permissions/UpdateDataSource',
  value: {
    id,
    name,
    description,
  },
});

/**
 * @typedef {{ id: string }} MsgRemoveDataSourceBody
 * @param { MsgRemoveDataSourceBody } param0
 * @returns {{ type: string, value: MsgRemoveDataSourceBody}}
 */
export const MsgRemoveDataSource = ({id}) => ({
  type: 'permissions/RemoveDataSource',
  value: {
    id,
  },
});

/**
 * @typedef {{ dataPointGroupId: string, dataSourceId: string }} MsgAddDataSourceToDataPointGroupBody
 * @param { MsgAddDataSourceToDataPointGroupBody } param0
 * @returns {{ type: string, value: MsgAddDataSourceToDataPointGroupBody}}
 */
export const MsgAddDataSourceToDataPointGroup = ({
  dataPointGroupId,
  dataSourceId,
}) => ({
  type: 'permissions/AddDataSourceToDataPointGroup',
  value: {
    dataPointGroupId,
    dataSourceId,
  },
});

/**
 * @typedef {{ dataPointGroupId: string, dataSourceId: string }} MsgRemoveDataSourceFromDataPointGroupBody
 * @param { MsgRemoveDataSourceFromDataPointGroupBody } param0
 * @returns {{ type: string, value: MsgRemoveDataSourceFromDataPointGroupBody}}
 */
export const MsgRemoveDataSourceFromDataPointGroup = ({
  dataPointGroupId,
  dataSourceId,
}) => ({
  type: 'permissions/RemoveDataSourceFromDataPointGroup',
  value: {
    dataPointGroupId,
    dataSourceId,
  },
});
