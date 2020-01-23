import {useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import User from './user';
import useFetch from '../utils/use-fetch';
import {getDataPointGroups} from '../services/data-point-groups';

export function useDataPointGroups() {
  const {fetch} = User.useContainer();
  const [dataPointGroups, setDataPointGroups] = useState([]);

  const fetcher = useCallback(() => getDataPointGroups(fetch), [fetch]);

  return {
    ...useFetch(fetcher, setDataPointGroups),
    dataPointGroups,
  };
}

const DataPointGroups = createContainer(useDataPointGroups);

export default DataPointGroups;
