/**
 * @typedef {{ choosableId: string, choosableType: string, optedIn: boolean }} Choice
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
 * @typedef {{ user: string, choosableId: string, choosableType, optedIn: boolean }} MsgChangeUserChoiceBody
 * @param { MsgChangeUserChoiceBody } param0
 * @returns {{ type: string, value: MsgChangeUserChoiceBody}}
 */
export const MsgChangeUserChoice = ({
  user,
  choosableId,
  choosableType,
  optedIn,
}) => ({
  type: 'permissions/ChangeUserChoice',
  value: {
    user,
    choosableId,
    choosableType,
    optedIn,
  },
});

/**
 * @typedef {{ user: string, requestId: string, dataPointGroupIds: string[], email: string, action: string }} MsgNewRequestBody
 * @param { MsgNewRequestBody } param0
 * @returns {{ type: string, value: MsgNewRequestBody}}
 */
export const MsgNewRequest = ({
  user,
  requestId,
  dataPointGroupIds,
  email,
  action,
}) => ({
  type: 'permissions/NewRequest',
  value: {
    action,
    dataPointGroupIds,
    email,
    requestId,
    user,
  },
});

/**
 * @typedef {{ user: string, requestId: string, status: string, error: string }} MsgUpdateRequestBody
 * @param { MsgUpdateRequestBody } param0
 * @returns {{ type: string, value: MsgUpdateRequestBody}}
 */
export const MsgUpdateRequest = ({user, requestId, status, error}) => ({
  type: 'permissions/UpdateRequest',
  value: {
    user,
    requestId,
    status,
    error: error || '',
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
