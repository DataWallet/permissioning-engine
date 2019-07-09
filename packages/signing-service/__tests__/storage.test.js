import test from 'ava';
import storage from '../lib/services/storage';

class MockStorageImplementation {
  constructor(data = {}) {
    this.data = data;
  }
  async get(id) {
    return Promise.resolve(this.data[id]);
  }

  async has(id) {
    return Promise.resolve(!!this.data[id]);
  }

  async set(key, value) {
    this.data[key] = value;
    return Promise.resolve();
  }
}

const mockStorageImplementation = new MockStorageImplementation({
  admin: {privateKey: '', publicKey: '', cosmosAddress: ''},
  support_1: '',
  support_2: '',
  user_1: '',
  user_2: '',
  user_: '',
});

const storageService = storage(mockStorageImplementation);

test.todo('encrypt cosmos private key', async t => {});

test('storage service returns key for id', async t => {
  const data = await storageService.get('admin');
  t.deepEqual(data, {privateKey: '', publicKey: '', cosmosAddress: ''});
});

test('storage service creates key when key does not exist', async t => {
  const data = await mockStorageImplementation.get('not_existing_user');
  t.is(data, null);

  const newData = await storageService('not_existing_user');
  t.truthy(newData.publicKey);
  t.truthy(newData.privateKey);
  t.truthy(newData.cosmosAddress);

  const mockData = await mockStorageImplementation.get('not_existing_user');
  t.deepEqual(newData, mockData);

  const retrievedAgainData = await storageService('not_existing_user');
  t.deepEqual(newData, retrievedAgainData);
});
