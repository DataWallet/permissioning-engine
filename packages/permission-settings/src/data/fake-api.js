const permissionSets = [
  {
    items: [
      {item_id: '123', default_value: true},
      {item_id: '456', default_value: true},
      {item_id: '147', default_value: true},
    ],
    name: 'Car stuff',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa.',
    set_id: 'car',
  },
  {
    items: [{item_id: '789', default_value: false}],
    name: 'Spendings',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa.',
    set_id: 'spendings',
  },
];

const permissionItems = {
  '123': {
    name: 'Gps Coords',
    shortDescription:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    data: ['Gps Data', 'Car Model'],
  },
  '456': {
    name: 'Abs Metrics',
    shortDescription:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    data: ['Tires', 'Inches'],
  },
  '789': {
    name: 'Gas Consumption',
    shortDescription:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    data: ['Gas', 'Average Speed'],
  },
  '147': {
    name: 'Breaks Statistics',
    shortDescription:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    data: ['Bathroom Usage'],
  },
};

function slowResolve(value, ms) {
  return new Promise(resolve => {
    setTimeout(() => resolve(value), ms);
  });
}
function slowReject(err, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(err), ms);
  });
}

export default function fetchFakeApi(path, delay = 200) {
  if (path === '/permissions/sets') {
    return slowResolve(permissionSets, delay);
  }
  if (path.startsWith('/permissions/sets/')) {
    const id = path.split('/permissions/sets/')[1];
    const permissionSet = permissionSets.find(set => set.set_id === id);
    if (!permissionSet) {
      return slowReject(
        new Error(`404 - permissionSet with id=${id} not found`),
        delay,
      );
    }
    const response = {
      ...permissionSet,
      items: permissionSet.items.map(({item_id: itemId}) => ({
        ...permissionItems[itemId],
        itemId,
      })),
    };
    return slowResolve(response, delay);
  }

  return slowReject(new Error('404'), delay);
}
