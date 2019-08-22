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

export function useDataPointGroups() {
  const {userId} = useUser();

  const [dataPointGroups, setDataPointGroups] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [selectedDataPointGroups, setSelectedDataPointGroups] = useState(
    R.pipe(
      R.filter(R.prop('selected')),
      R.pluck('id'),
    )(dataPointGroups),
  );

  return {
    fetchingDataPointGroups: fetching,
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
    onDownloadSelected: ids => {
      setFetching(true);
      return addRequests(userId, 'download', ids)
        .then(() => setFetching(false))
        .catch(() => {
          setFetching(false);
        });
    },
    onDeleteSelected: ids => {
      setFetching(true);
      addRequests(userId, 'delete', ids)
        .then(() => setFetching(false))
        .catch(() => {
          setFetching(false);
        });
    },
  };
}

const DataPointGroups = createContainer(useDataPointGroups);

export default DataPointGroups;
