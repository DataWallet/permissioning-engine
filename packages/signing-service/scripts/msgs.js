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
