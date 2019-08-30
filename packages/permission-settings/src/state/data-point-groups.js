import {useState} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {addRequests} from '../services/requests';
import {useUser} from './user';
import useFetch from '../utils/use-fetch';
import {getDataPointGroups} from '../services/data-point-groups';
import {
  addOptedOutUseCasesToUser,
  getAllUseCases,
  getOptedOutUseCases,
} from '../services/use-cases';

const isSuperset = R.compose(
  R.isEmpty,
  R.flip(R.without),
);

const findRelevantUseCaseIds = ({
  dataPointGroupIds,
  useCases,
  optedOutUseCaseIds,
}) =>
  R.pipe(
    R.filter(
      R.allPass([
        R.pipe(
          R.path(['dataPointGroups']),
          R.pluck('id'),
          R.find(id => R.includes(id, dataPointGroupIds)),
        ),
        R.pathSatisfies(required => required === false, [
          'useCase',
          'required',
        ]),
      ]),
    ),
    R.map(R.path(['useCase', 'id'])),
    R.without(optedOutUseCaseIds),
  )(useCases);

export async function getUseCasesToBeDisabled({
  dataPointGroupIds,
  userId,
  full = false,
  filterOptedOut = true,
}) {
  const [useCases, optedOutUseCaseIds] = await Promise.all([
    getAllUseCases(),
    getOptedOutUseCases(userId),
  ]);
  const relevantUseCaseIds = findRelevantUseCaseIds({
    dataPointGroupIds,
    useCases,
    optedOutUseCaseIds: filterOptedOut ? optedOutUseCaseIds : [],
  });

  if (!full) {
    return relevantUseCaseIds;
  }
  return useCases.filter(x => relevantUseCaseIds.includes(x.useCase.id));
}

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
      const relevantUseCaseIds = await getUseCasesToBeDisabled({
        dataPointGroupIds,
        userId,
      });

      if (relevantUseCaseIds.length) {
        await addOptedOutUseCasesToUser(userId, relevantUseCaseIds);
      }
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
