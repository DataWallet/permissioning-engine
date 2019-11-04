import test from 'ava';
import {dataSourceFactory} from './factories';
import {
  createAndUpdateDataSourceMessagesFromDiff,
  deleteDataSourceMessagesFromDiff,
} from '../../../lib/handlers/new-published-draft';

test('createAndUpdateDataSourcesMessagesFromDiff', t => {
  const dataSource1 = dataSourceFactory('1');
  const dataSource2 = dataSourceFactory('2');
  const dataSource3 = dataSourceFactory('3');
  const dataSource4 = dataSourceFactory('4');

  const d = {
    toCreate: [dataSource1, dataSource4],
    toUpdate: [dataSource2],
    toDelete: [dataSource3],
  };

  const messages = createAndUpdateDataSourceMessagesFromDiff(d);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataSource',
      value: {...dataSource1, sender: undefined},
    },
    {
      type: 'permissions/AddDataSource',
      value: {...dataSource4, sender: undefined},
    },
    {
      type: 'permissions/UpdateDataSource',
      value: {...dataSource2, sender: undefined},
    },
  ]);
});

test('deleteDataSourcesMessagesFromDiff', t => {
  const dataSource1 = dataSourceFactory('1');
  const dataSource2 = dataSourceFactory('2');
  const dataSource3 = dataSourceFactory('3');
  const dataSource4 = dataSourceFactory('4');

  const d = {
    toCreate: [dataSource1, dataSource4],
    toUpdate: [dataSource2],
    toDelete: [dataSource3],
  };

  const messages = deleteDataSourceMessagesFromDiff(d);

  t.deepEqual(messages, [
    {
      type: 'permissions/RemoveDataSource',
      value: {id: '3', sender: undefined},
    },
  ]);
});
