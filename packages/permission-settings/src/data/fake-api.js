const permissionSets = [
  {
    items: [
      {item_id: '123', default_value: true},
      {item_id: '456', default_value: true},
      {item_id: '147', default_value: true},
    ],
    name: 'Car stuff',
    description: 'Does stuff with cars',
    set_id: 'car',
  },
  {
    items: [{item_id: '789', default_value: false}],
    name: 'Spendings',
    description: 'How much your car cost you?',
    set_id: 'spendings',
  },
];

const permissionItems = {
  '123': {
    name: 'gps coords',
    shortDescription: 'albert einstein made this possible',
    data: ['Gps Data', 'Car Model'],
  },
  '456': {
    name: 'abs metrics',
    shortDescription: 'tokyo drift',
    data: ['Tires', 'Inches'],
  },
  '789': {
    name: 'gas consumption',
    shortDescription: '1 dan / km',
    data: ['Gas', 'Average Speed'],
  },
  '147': {
    name: 'breaks',
    shortDescription: 'gotta go fast',
    data: ['Bathroom Usage'],
  },
};

function slowResolve(value, ms = 200) {
  return new Promise(resolve => {
    setTimeout(() => resolve(value), ms);
  });
}
function slowReject(err, ms = 200) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(err), ms);
  });
}

export default function fetchFakeApi(path) {
  if (path === '/permissions/sets') {
    return slowResolve(permissionSets);
  }
  if (path.startsWith('/permissions/sets/')) {
    const id = path.split('/permissions/sets/')[1];
    const permissionSet = permissionSets.find(set => set.set_id === id);
    if (!permissionSet) {
      return slowReject(
        new Error(`404 - permissionSet with id=${id} not found`),
      );
    }
    const response = {
      ...permissionSet,
      items: permissionSet.items.map(({item_id: itemId}) => ({
        ...permissionItems[itemId],
        itemId,
      })),
    };
    return slowResolve(response);
  }

  return slowReject(new Error('404'));
}
