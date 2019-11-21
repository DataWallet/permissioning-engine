import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {addRequests} from '../services/requests';
import {useUser} from './user';
import useFetch from '../utils/use-fetch';
import {getDataPointGroups} from '../services/data-point-groups';
import {
  optOutFromUseCases,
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
  // only pick the usecases explicitly opted-in by the user
  const userOptedInIds = R.pipe(
    R.filter(R.propEq('optedIn', true)),
    R.pluck('useCaseId'),
  )(choices);

  // only pick the usecases explicitly opted-out by the user
  const userOptedOutIds = R.pipe(
    R.filter(R.propEq('optedIn', false)),
    R.pluck('useCaseId'),
  )(choices);

  const useCasesWithRelevantDataPointsGroup = R.filter(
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
  )(useCasesWithRelevantDataPointsGroup);

  const relevantUseCases = R.pipe(
    R.map(R.path(['useCase', 'id'])),
    R.filter(
      R.anyPass([
        keepOptedOut
          ? R.T
          : // only usecases that are not opted-out and defaults to opted-in
            id =>
              R.includes(id, defaultOptInUseCaseIds) &&
              !R.includes(id, userOptedOutIds),
        // only usecases that are opted-in
        id => R.includes(id, userOptedInIds),
      ]),
    ),
  )(useCasesWithRelevantDataPointsGroup);

  return relevantUseCases;
};

export async function getUseCasesToBeDisabled({
  dataPointGroupIds,
  userId,
  full = false,
  keepOptedOut = true,
  fetch,
}) {
  const [useCases, choices] = await Promise.all([
    getAllUseCases(fetch),
    getUserChoices(userId, fetch),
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

const findByUseCaseId = (id, path = []) =>
  R.find(R.pathEq([...path, 'useCaseId'], id));

async function getUseCases({userId, fetch}) {
  const [useCasesAndDataPointGroups, choices] = await Promise.all([
    getAllUseCases(fetch),
    getUserChoices(userId, fetch),
  ]);
  const useCases = useCasesAndDataPointGroups.map(
    ({useCase, dataPointGroups}) => ({...useCase, dataPointGroups}),
  );

  return useCases.map(useCase =>
    R.mergeRight(useCase, {
      optedIn: R.pipe(
        findByUseCaseId(useCase.id),
        R.prop('optedIn'),
        R.defaultTo(useCase.optInByDefault),
      )(choices),
    }),
  );
}

export function useDataPointGroups() {
  const {userId, fetch} = useUser();

  const [dataPointGroups, setDataPointGroups] = useState([]);
  const [useCases, setUseCases] = useState([]);
  const [requestingDataPointGroups, setRequesting] = useState(false);
  const [selectedDataPointGroups, setSelectedDataPointGroups] = useState(
    R.pipe(
      R.filter(R.prop('selected')),
      R.pluck('id'),
    )(dataPointGroups),
  );
  const useCasesFetcher = useCallback(
    ({dataPointGroupId}) => getUseCases({dataPointGroupId, userId, fetch}),
    [fetch, userId],
  );
  const fetcher = useCallback(() => getDataPointGroups(fetch), [fetch]);
  const {error, fetch: fetchDataPointGroups, fetching} = useFetch(
    fetcher,
    useCallback(payload => {
      setDataPointGroups(
        payload.map(({dataPointGroup, dataSources}) => ({
          ...dataPointGroup,
          dataSources,
        })),
      );
    }, []),
  );
  const {
    error: useCasesError,
    fetch: fetchUseCases,
    fetching: fetchingUseCases,
  } = useFetch(useCasesFetcher, setUseCases);

  const statefulRequest = async (action, dataPointGroupIds) => {
    setRequesting(true);
    try {
      await addRequests(userId, action, dataPointGroupIds, fetch);
      await fetchDataPointGroups();
    } catch (err) {
      // todo ?
    }
    if (action === ACTIONS.DELETE) {
      const relevantUseCaseIds = await getUseCasesToBeDisabled({
        dataPointGroupIds,
        userId,
        keepOptedOut: false,
        fetch,
      });

      if (relevantUseCaseIds.length) {
        await optOutFromUseCases(userId, relevantUseCaseIds, fetch);
      }
    }
    setSelectedDataPointGroups([]);
    setRequesting(false);
  };

  return {
    error,
    fetch: fetchDataPointGroups,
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
    fetchUseCases,
    useCases,
    useCasesError,
    fetchingUseCases,
  };
}

const DataPointGroups = createContainer(useDataPointGroups);

export default DataPointGroups;
