import {useState} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {addRequests} from '../services/requests';
import {useUser} from './user';
import useFetch from '../utils/use-fetch';
import {getDataPointGroups} from '../services/data-point-groups';
import {
  optOutFromUseCase,
  getAllUseCases,
  getUserChoices,
} from '../services/use-cases';

const isSuperset = R.compose(
  R.isEmpty,
  R.flip(R.without),
);

const findRelevantUseCaseIds = ({
  dataPointGroupIds,
  useCases,
  choices,
  keepOptedOut,
}) => {
  // only pick the explicitely opted-in usecases
  const explicitelyOptedInIds = R.pipe(
    R.filter(R.propEq('optedIn', true)),
    R.pluck('useCaseId'),
  )(choices);

  // only pick the explicitely opted-out usecases
  const explicitelyOptedOutIds = R.pipe(
    R.filter(R.propEq('optedIn', false)),
    R.pluck('useCaseId'),
  )(choices);

  const potentiallyRelevantUseCases = R.filter(
    R.allPass([
      // only pick non-required use-cases
      R.pathSatisfies(R.isEmpty, ['useCase', 'required']),
      // only pick use-cases using these dataPointGroupIds
      R.pipe(
        R.path(['dataPointGroups']),
        R.pluck('id'),
        R.find(id => R.includes(id, dataPointGroupIds)),
      ),
    ]),
    useCases,
  );

  // only usecases that default to true
  const defaultOptInUseCaseIds = R.pipe(
    R.filter(R.pathSatisfies(R.equals(true), ['useCase', 'optInByDefault'])),
    R.map(R.path(['useCase', 'id'])),
  )(potentiallyRelevantUseCases);

  const relevantUseCases = R.pipe(
    R.map(R.path(['useCase', 'id'])),
    R.filter(
      R.anyPass([
        keepOptedOut
          ? R.T
          : // only usecases that are not opted-out and defaults to opted-in
            id =>
              R.includes(id, defaultOptInUseCaseIds) &&
              !R.includes(id, explicitelyOptedOutIds),
        // only usecases that are opted-in
        id => R.includes(id, explicitelyOptedInIds),
      ]),
    ),
  )(potentiallyRelevantUseCases);

  return relevantUseCases;
};

export async function getUseCasesToBeDisabled({
  dataPointGroupIds,
  userId,
  full = false,
  keepOptedOut = true,
}) {
  const [useCases, choices] = await Promise.all([
    getAllUseCases(),
    getUserChoices(userId),
  ]);
  const relevantUseCaseIds = findRelevantUseCaseIds({
    dataPointGroupIds,
    useCases,
    choices,
    keepOptedOut,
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
        keepOptedOut: false,
      });

      if (relevantUseCaseIds.length) {
        await optOutFromUseCase(userId, relevantUseCaseIds);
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
