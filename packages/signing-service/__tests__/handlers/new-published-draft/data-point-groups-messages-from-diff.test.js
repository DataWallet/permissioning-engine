import test from 'ava';
import * as R from 'ramda';
import {dataPointGroupFactory} from '@datawallet/common/node/tests/factories';
import {
  createAndUpdateDataPointGroupMessagesFromDiff,
  deleteDataPointGroupMessagesFromDiff,
} from '../../../lib/handlers/new-published-draft';

test('createAndUpdateDataPointGroupsMessagesFromDiff', t => {
  const dataPointGroup1 = dataPointGroupFactory('1');
  const dataPointGroup2 = dataPointGroupFactory('2');
  const dataPointGroup3 = dataPointGroupFactory('3');
  const dataPointGroup4 = dataPointGroupFactory('4');

  const d = {
    toCreate: [dataPointGroup1, dataPointGroup4],
    toUpdate: [dataPointGroup2],
    toDelete: [dataPointGroup3],
  };

  const messages = createAndUpdateDataPointGroupMessagesFromDiff(d);

  const omitDraftOnlyFieldsFromDataPointGroups = R.omit([
    'dataObjectId',
    'dataSources',
  ]);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup1),
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup4),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...omitDraftOnlyFieldsFromDataPointGroups(dataPointGroup2),
        sender: undefined,
      },
    },
  ]);
});

test('deleteDataPointGroupsMessagesFromDiff', t => {
  const dataPointGroup1 = dataPointGroupFactory('1');
  const dataPointGroup2 = dataPointGroupFactory('2');
  const dataPointGroup3 = dataPointGroupFactory('3');
  const dataPointGroup4 = dataPointGroupFactory('4');

  const d = {
    toCreate: [dataPointGroup1, dataPointGroup4],
    toUpdate: [dataPointGroup2],
    toDelete: [dataPointGroup3],
  };

  const messages = deleteDataPointGroupMessagesFromDiff(d);

  t.deepEqual(messages, [
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {id: '3', sender: undefined},
    },
  ]);
});
