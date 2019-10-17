import test from 'ava';
import {dataPointGroupFactory} from './factories';
import {dataPointGroupMessagesFromDiff} from '../../../lib/message-handlers/new-published-draft';

test('dataPointGroupsMessagesFromDiff', t => {
  const dataPointGroup1 = dataPointGroupFactory('1');
  const dataPointGroup2 = dataPointGroupFactory('2');
  const dataPointGroup3 = dataPointGroupFactory('3');
  const dataPointGroup4 = dataPointGroupFactory('4');

  const d = {
    toCreate: [dataPointGroup1, dataPointGroup4],
    toUpdate: [dataPointGroup2],
    toDelete: [dataPointGroup3],
  };

  const messages = dataPointGroupMessagesFromDiff(d);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataPointGroup',
      value: {...dataPointGroup1, sender: undefined},
    },
    {
      type: 'permissions/AddDataPointGroup',
      value: {...dataPointGroup4, sender: undefined},
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {...dataPointGroup2, sender: undefined},
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {id: '3', sender: undefined},
    },
  ]);
});
