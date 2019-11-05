import test from 'ava';
import {
  dataSourceFactory,
  dataPointGroupFactory,
} from '@datawallet/common/node/tests/factories';
import {addDataSourceToDataPointGroupMessagesForUpdatedDataPointGroups} from '../../../lib/handlers/new-published-draft';

test('addDataSourceToDataPointGroupMessagesForUpdatedDataPointGroups', t => {
  const dataPointGroup1Current = dataPointGroupFactory('dg1');
  const dataPointGroup2Current = dataPointGroupFactory('dg2');
  const dataPointGroup3Current = dataPointGroupFactory('dg3');

  const dataSource1 = dataSourceFactory('ds1');
  const dataSource2 = dataSourceFactory('ds2');
  const dataSource3 = dataSourceFactory('ds3');
  const dataSource4 = dataSourceFactory('ds4');
  const dataSource5 = dataSourceFactory('ds5');
  const dataSource6 = dataSourceFactory('ds6');

  dataPointGroup1Current.dataSources = [dataSource1, dataSource2, dataSource3];

  dataPointGroup2Current.dataSources = [dataSource4];

  dataPointGroup3Current.dataSources = [dataSource5, dataSource6];

  const dataPointGroup1Draft = dataPointGroupFactory('dg1');
  const dataPointGroup2Draft = dataPointGroupFactory('dg2');
  const dataPointGroup3Draft = dataPointGroupFactory('dg3');

  dataPointGroup1Draft.dataSources = [dataSource1, dataSource2, dataSource4];

  dataPointGroup2Draft.dataSources = [dataSource5, dataSource4];

  dataPointGroup3Draft.dataSources = [dataSource5, dataSource6];

  const messages = addDataSourceToDataPointGroupMessagesForUpdatedDataPointGroups(
    [dataPointGroup1Current, dataPointGroup2Current, dataPointGroup3Current],
    [dataPointGroup1Draft, dataPointGroup2Draft, dataPointGroup3Draft],
  );

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataPointGroupId: 'dg1',
        dataSourceId: 'ds4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataPointGroupId: 'dg2',
        dataSourceId: 'ds5',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataSourceFromDataPointGroup',
      value: {
        dataPointGroupId: 'dg1',
        dataSourceId: 'ds3',
        sender: undefined,
      },
    },
  ]);
});
