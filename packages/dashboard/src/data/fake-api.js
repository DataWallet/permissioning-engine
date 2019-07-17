import permissionSets from './permission_sets.json';
import permissionItems from './permission_items.json';


function slowResolve(value, ms=200) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms)
  })
}
function slowReject(err, ms=200) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(err), ms)
  })
}

export default function fetchFakeApi(path) {
  if (path === '/permissions/sets') {
    return slowResolve(permissionSets);
  }
  if (path === '/permissions/items') {
    return slowResolve(permissionItems);
  }
  if (path.startsWith('/permissions/items/')) {
    const id = path.split('/permissions/items/')[1];
    if (!permissionItems[id]) {
      return slowReject(new Error('404'));
    }
    return slowResolve(permissionItems[id]);
  }

  return slowReject(new Error('404'));
}
