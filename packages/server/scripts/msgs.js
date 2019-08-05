export const addItem = ({name, description, shortDescription, sender}) => ({
  type: 'permissions/AddPermissionItem',
  value: {
    name,
    description,
    shortDescription,
    sender,
  },
});

export const addSet = ({name, description, shortDescription, sender}) => ({
  type: 'permissions/AddPermissionSet',
  value: {
    name,
    description,
    shortDescription,
    sender,
  },
});

export const updateItem = ({
  id,
  name,
  description,
  shortDescription,
  sender,
}) => ({
  type: 'permissions/UpdateItem',
  value: {
    name,
    description,
    shortDescription,
    sender,
  },
});

export const addItemToSet = ({item_id, set_id, default_value, sender}) => ({
  type: 'permissions/AddItemToPermissionSet',
  value: {
    item_id,
    set_id,
    default_value,
    sender,
  },
});

// todo: for user operations like registerToSet and setUserChoices, differentiate between
// the user sending the request and an admin targeting a user.
export const registerToSet = ({set_id, sender}) => ({
  type: 'permissions/RegisterToSet',
  value: {
    set_id,
    sender,
  },
});

// items = []{item_id: String, value: Boolean}
export const setUserChoices = ({set_id, items, sender}) => ({
  type: 'permissions/SetUserItem',
  value: {
    set_id,
    items,
    sender,
  },
});
