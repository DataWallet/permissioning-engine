import fetch from './fetch';
import getCredentials from './credentials';

const GROUP_NAME = 'dw_permission_settings';
const GROUP_LABEL = 'Datawallet Permission Settings';

function getGroup(accessToken) {
  return fetch({
    path: `/properties/v1/contacts/groups/named/${GROUP_NAME}`,
    accessToken,
    params: {
      includeProperties: true,
    },
  });
}

function createGroup(accessToken) {
  return fetch({
    path: `/properties/v1/contacts/groups`,
    accessToken,
    fetchOptions: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: {
        name: GROUP_NAME,
        displayName: GROUP_LABEL,
      },
    },
  });
}

async function managePropGroup(accessToken) {
  let group = await getGroup(accessToken);

  if (group.status === 'error' && group.groupsErrorCode === 'GROUP_NOT_FOUND') {
    group = await createGroup(accessToken);
  }

  group.properties = (group.properties || []).map(prop => prop.name);

  return group;
}

function evaluateProps(synced, groupProps, customProps) {
  const usedProps = Object.values(synced).map(([, prop]) => prop);

  const added = [];
  const removed = [];

  groupProps.forEach(prop => {
    if (!usedProps.includes(prop)) {
      removed.push(prop);
    }
  });

  customProps.forEach(prop => {
    if (usedProps.includes(prop.value) && !groupProps.includes(prop.value)) {
      added.push(prop);
    }
  });

  return {added, removed};
}

function createProps(props, accessToken) {
  const waiting = props.map(({label, value}) =>
    fetch({
      path: `/properties/v1/contacts/properties`,
      accessToken,
      fetchOptions: {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: {
          name: value,
          label,
          groupName: GROUP_NAME,
          type: 'enumeration',
          fieldType: 'booleancheckbox',
          options: [{label: 'No', value: false}, {label: 'Yes', value: true}],
        },
      },
    }),
  );

  return Promise.all(waiting);
}

function removeProps(props, accessToken) {
  const waiting = props.map(prop =>
    fetch({
      path: `/properties/v1/contacts/properties/named/${prop}`,
      accessToken,
      fetchOptions: {
        method: 'DELETE',
      },
    }),
  );

  return Promise.all(waiting);
}

export default async function manageProperties(
  companyId,
  synced = {},
  customProps = [],
) {
  const {accessToken} = await getCredentials({companyId});

  // create a contact property group if not already there and list its props
  const group = await managePropGroup(accessToken);

  // compare the actually used props with the group's props and customProps to know what to create/remove
  const props = evaluateProps(synced, group.properties, customProps);

  // create/remove the listed props
  await createProps(props.added, accessToken);
  await removeProps(props.removed, accessToken);
}
