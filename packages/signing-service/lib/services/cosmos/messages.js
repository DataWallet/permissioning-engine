/**
 * @typedef {{ user: string, useCaseId: string, optedIn: boolean }} MsgChangeUserChoiceBody
 * @param { MsgChangeUserChoiceBody } param0
 * @returns {{ type: string, value: MsgChangeUserChoiceBody}}
 */
export const MsgChangeUserChoice = ({user, useCaseId, optedIn}) => ({
  type: 'permissions/ChangeUserChoice',
  value: {
    user,
    useCaseId,
    optedIn,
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
 * @typedef {{ useCaseId: string, optedIn: boolean }} Choice
 * @typedef {{ userId: string, choices: Choice[] }} MsgSetDefaultChoices
 * @param { MsgSetDefaultChoices } param0
 * @returns {{ type: string, value: MsgSetDefaultChoices }}
 */
export const MsgSetDefaultChoices = ({userId, choices}) => ({
  type: 'permissions/SetDefaultChoices',
  value: {
    userId,
    choices,
  },
});

/**
 * @typedef {{ user: string, dataPointGroupRequestId: string, dataPointGroupIds: string[], action: string }} MsgNewRequestBody
 * @param { MsgNewRequestBody } param0
 * @returns {{ type: string, value: MsgNewRequestBody}}
 */
export const MsgNewRequest = ({
  user,
  dataPointGroupRequestId,
  dataPointGroupIds,
  action,
}) => ({
  type: 'permissions/NewRequest',
  value: {
    action,
    dataPointGroupIds,
    dataPointGroupRequestId,
    user,
  },
});

/**
 * @typedef {{ user: string, dataPointGroupRequestId: string, status: string, error: string }} MsgUpdateRequestBody
 * @param { MsgUpdateRequestBody } param0
 * @returns {{ type: string, value: MsgUpdateRequestBody}}
 */
export const MsgUpdateRequest = ({
  user,
  dataPointGroupRequestId,
  status,
  error,
}) => ({
  type: 'permissions/UpdateRequest',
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
 * @typedef {{ role: string, account: string, hasRole: boolean }} MsgSetAccountInRoleBody
 * @param { MsgSetAccountInRoleBody } param0
 * @returns {{ type: string, value: MsgSetAccountInRoleBody}}
 */
export const MsgSetAccountInRole = ({role, account, hasRole}) => ({
  type: 'rbac/SetAccountInRole',
  value: {
    role,
    account,
    hasRole,
  },
});
