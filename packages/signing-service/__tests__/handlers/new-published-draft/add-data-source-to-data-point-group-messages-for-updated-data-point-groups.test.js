import test from 'ava';
import {dataSourceFactory, dataPointGroupFactory} from './factories';
import {addDataSourceToDataPointGroupMessagesForUpdatedDataPointGroups} from '../../../lib/handlers/new-published-draft';

test('addDataSourceToDataPointGroupMessagesForUpdatedDataPointGroups', t => {
  const dataPointGroup1Current = dataPointGroupFactory('uc1');
  const dataPointGroup2Current = dataPointGroupFactory('uc2');
  const dataPointGroup3Current = dataPointGroupFactory('uc3');

  const dataSource1 = dataSourceFactory('dg1');
  const dataSource2 = dataSourceFactory('dg2');
  const dataSource3 = dataSourceFactory('dg3');
  const dataSource4 = dataSourceFactory('dg4');
  const dataSource5 = dataSourceFactory('dg5');
  const dataSource6 = dataSourceFactory('dg6');

  dataPointGroup1Current.dataSources = [dataSource1, dataSource2, dataSource3];

  dataPointGroup2Current.dataSources = [dataSource4];

  dataPointGroup3Current.dataSources = [dataSource5, dataSource6];

  const dataPointGroup1Draft = dataPointGroupFactory('uc1');
  const dataPointGroup2Draft = dataPointGroupFactory('uc2');
  const dataPointGroup3Draft = dataPointGroupFactory('uc3');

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
        dataPointGroupId: 'uc1',
        dataSourceId: 'dg4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataSourceToDataPointGroup',
      value: {
        dataPointGroupId: 'uc2',
        dataSourceId: 'dg5',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataSourceFromDataPointGroup',
      value: {
        dataPointGroupId: 'uc1',
        dataSourceId: 'dg3',
        sender: undefined,
      },
    },
  ]);
});
