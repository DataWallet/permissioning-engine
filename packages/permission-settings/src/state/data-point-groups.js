import {useState} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import {DUMMY_USER, ACTIONS} from '@datawallet/constants/cosmos';
import {addRequests} from '../services/requests';
import {useUser} from './user';
import useFetch from '../utils/use-fetch';
import {getDataPointGroups} from '../services/data-point-groups';
import {addOptedOutUseCasesToUser, getAllUseCases} from '../services/use-cases';

const isSuperset = R.compose(
  R.isEmpty,
  R.flip(R.without),
);

const findRelevantUseCases = R.curry((dataPointGroupIds, useCases) =>
  R.pipe(
    R.filter(
      R.pipe(
        R.path(['dataPointGroups']),
        R.map(R.path(['id'])),
        R.find(id => R.includes(id, dataPointGroupIds)),
      ),
    ),
    R.map(R.path(['useCase', 'id'])),
  )(useCases),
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

  const statefulRequest = async (action, dataPointGroupIds) => {
    setRequesting(true);
    try {
      await addRequests(userId, action, dataPointGroupIds);
      await fetch();
    } catch (err) {
      // todo ?
    }
    if (action === ACTIONS.DELETE) {
      const relevantUseCases = await getAllUseCases().then(
        findRelevantUseCases(dataPointGroupIds),
      );
      await addOptedOutUseCasesToUser(DUMMY_USER.id, relevantUseCases);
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
    onDownloadSelected: ids => statefulRequest(ACTIONS.DOWNLOAD, ids),
    onDeleteSelected: ids => statefulRequest(ACTIONS.DELETE, ids),
  };
}

const DataPointGroups = createContainer(useDataPointGroups);

export default DataPointGroups;
