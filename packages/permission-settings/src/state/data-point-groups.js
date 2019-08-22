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
  const [requestingDataPointGroups, setRequesting] = useState(false);
  const [selectedDataPointGroups, setSelectedDataPointGroups] = useState(
    R.pipe(
      R.filter(R.prop('selected')),
      R.pluck('id'),
    )(dataPointGroups),
  );

  const {error, fetch, fetching} = useFetch(
    getDataPointGroups,
    setDataPointGroups,
  );

  const statefulRequest = async (action, ids) => {
    setRequesting(true);
    try {
      await addRequests(userId, action, ids);
      await fetch();
    } catch (err) {
      // todo ?
    }
    setRequesting(false);
  };

  return {
    error,
    fetch,
    fetching,
    requestingDataPointGroups,
    dataPointGroups: dataPointGroups.map(x => ({
      ...x,
      selected: R.includes(x.id, selectedDataPointGroups),
    })),
    onDataPointChange: ids => {
      if (isSuperset(ids, selectedDataPointGroups)) {
        setSelectedDataPointGroups(R.without(ids));
      } else {
        setSelectedDataPointGroups(R.union(ids));
      }
    },
    onDownloadSelected: ids => statefulRequest('download', ids),
    onDeleteSelected: ids => statefulRequest('delete', ids),
  };
}

const DataPointGroups = createContainer(useDataPointGroups);

export default DataPointGroups;
