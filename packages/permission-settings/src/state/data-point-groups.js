import {useState} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import {DUMMY_USER} from '@datawallet/constants/cosmos';
import {addRequests} from '../services/requests';
import {useUser} from './user';
import useFetch from '../utils/use-fetch';
import {getDataPointGroups} from '../services/data-point-groups';
import {addOptedOutUseCaseToUser, getAllUseCases} from '../services/use-cases';

const DOWNLOAD_ACTION = 'download';
const DELETE_ACTION = 'delete';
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
    if (action === DELETE_ACTION) {
      const useCases = await getAllUseCases();
      const relevantUseCases = useCases.filter(({dataPoints}) =>
        dataPoints.find(({id}) => ids.includes(id)),
      );
      await Promise.all(
        relevantUseCases.map(({useCase: {id}}) =>
          addOptedOutUseCaseToUser(DUMMY_USER.id, id),
        ),
      );
    }
    setSelectedDataPointGroups([]);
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
    onDownloadSelected: ids => statefulRequest(DOWNLOAD_ACTION, ids),
    onDeleteSelected: ids => statefulRequest(DELETE_ACTION, ids),
  };
}

const DataPointGroups = createContainer(useDataPointGroups);

export default DataPointGroups;
