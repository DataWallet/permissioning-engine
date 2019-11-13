import test from 'ava';
import {
  dataSourceFactory,
  dataPointGroupFactory,
} from '@datawallet/common/node/tests/factories';
import {addDataSourceToDataPointGroupMessagesForNewDataPointGroups} from '../../../lib/handlers/new-published-draft';

test('addDataSourceToDataPointGroupMessagesForNewDataPointGroups', t => {
  const dataPointGroup1 = dataPointGroupFactory('dg1');
  const dataPointGroup2 = dataPointGroupFactory('dg2');
  const dataPointGroup3 = dataPointGroupFactory('dg3');

  dataPointGroup1.dataSources = [
    dataSourceFactory('ds1'),
    dataSourceFactory('ds2'),
    dataSourceFactory('ds3'),
  ];

  dataPointGroup2.dataSources = [dataSourceFactory('ds4')];

  dataPointGroup3.dataSources = [
    dataSourceFactory('ds5'),
    dataSourceFactory('ds6'),
  ];

  const messages = addDataSourceToDataPointGroupMessagesForNewDataPointGroups([
    dataPointGroup1,
    dataPointGroup2,
    dataPointGroup3,
  ]);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataPointGroupId: 'dg1',
        dataSourceId: 'ds1',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataPointGroupId: 'dg1',
        dataSourceId: 'ds2',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataPointGroupId: 'dg1',
        dataSourceId: 'ds3',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataPointGroupId: 'dg2',
        dataSourceId: 'ds4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataPointGroupId: 'dg3',
        dataSourceId: 'ds5',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataPointGroupId: 'dg3',
        dataSourceId: 'ds6',
        sender: undefined,
      },
    },
  ]);
});
