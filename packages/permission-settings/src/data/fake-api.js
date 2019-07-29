const permissionCategoriesDetails = [
  {
    items: [
      {item_id: '123', default_value: true},
      {item_id: '456', default_value: true},
      {item_id: '147', default_value: true},
    ],
    name: 'Marketing and communications',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa.',
    id: 'marketing',
  },
  {
    items: [{item_id: '789', default_value: false}],
    name: 'Emergency Services',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa.',
    id: 'emergency',
  },
  {
    items: [{item_id: '789', default_value: false}],
    name: 'Location Services',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa.',
    id: 'location',
  },
  {
    items: [{item_id: '789', default_value: false}],
    name: 'Engineering and product improvement',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa.',
    id: 'improvements',
  },
  {
    items: [{item_id: '789', default_value: false}],
    name: 'Data sharing with our partners',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa.',
    id: 'partners',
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

export async function getUseCaseCategory() {
  const response = await fetch('http://127.0.0.1:5000/permissions/usecases');
  const result = await response.json();
  return {
    name: 'Marketing',
    description: 'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    useCases: result.useCases.map(useCase => ({
      ...useCase.useCase,
      dataPoints: useCase.dataPoints
    }))
  }
}

export default function fetchFakeApi(path, delay = 200) {
  if (path === '/permissions/sets') {
    return slowResolve(permissionCategoriesDetails, delay);
  }
  if (path.startsWith('/permissions/categories/')) {
    const id = path.split('/permissions/categories/')[1];
    const permissionCategory = permissionCategoriesDetails.find(
      set => set.id === id,
    );
    if (!permissionCategory) {
      return slowReject(
        new Error(`404 - permissionCategory with id=${id} not found`),
        delay,
      );
    }
    const response = {
      ...permissionCategory,
      items: permissionCategory.items.map(({item_id: itemId}) => ({
        ...permissionItems[itemId],
        itemId,
      })),
    };
    return slowResolve(response, delay);
  }

  return slowReject(new Error('404'), delay);
}
