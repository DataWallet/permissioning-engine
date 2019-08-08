import {useState} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import {addRequests} from '../services/requests';
import {useUser} from './user';
import useFetch from '../utils/use-fetch';
import {getDataPointGroups} from '../services/data-point-groups';

const isSuperset = R.compose(
  R.isEmpty,
  R.flip(R.without),
);

const DATA_POINT_GROUPS = [
  {
    heading: 'GM ID account and vehicle information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
    id: '123',
  },
  {
    heading: 'GM Onstar Services information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
    id: '456',
  },
  {
    heading: 'Vehicle Telemetry information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
    id: '789',
  },
  {
    heading: 'Advertising Partner information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
    id: '147',
  },
];

export function useDataPointGroups() {
  const {userId} = useUser();

  const [dataPointGroups, setDataPointGroups] = useState([]);
  const [selectedDataPointGroups, setSelectedDataPointGroups] = useState(
    R.pipe(
      R.filter(R.prop('selected')),
      R.pluck('id'),
    )(dataPointGroups),
  );

  return {
    dataPointGroups: dataPointGroups.map(x => ({
      ...x,
      selected: R.includes(x.id, selectedDataPointGroups),
    })),
    ...useFetch(getDataPointGroups, setDataPointGroups),
    onDataPointChange: ids => {
      if (isSuperset(ids, selectedDataPointGroups)) {
        setSelectedDataPointGroups(R.without(ids));
      } else {
        setSelectedDataPointGroups(R.union(ids));
      }
    },
    onDownloadSelected: ids =>
      addRequests(
        userId,
        ids.map(id => ({dataPointGroupId: id, action: 'Download'})),
      ),
    onDeleteSelected: ids =>
      addRequests(
        userId,
        ids.map(id => ({dataPointGroupId: id, action: 'Delete'})),
      ),
  };
}

const DataPointGroups = createContainer(useDataPointGroups);

export default DataPointGroups;
