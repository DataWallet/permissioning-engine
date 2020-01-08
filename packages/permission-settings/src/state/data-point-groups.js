import {useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import User from './user';
import useFetch from '../utils/use-fetch';
import {getDataPointGroups} from '../services/data-point-groups';

const groupByArray = keysFn =>
  R.reduce((acc, item) => {
    const keys = keysFn(item);
    const res = {...acc};
    for (const key of keys) {
      // eslint-disable-line no-restricted-syntax
      if (!(key in res)) {
        res[key] = [];
      }
      res[key].push(item);
    }
    return res;
  }, {});

export function useDataPointGroups() {
  const {fetch} = User.useContainer();
  const [dataPointGroups, setDataPointGroups] = useState([]);

  const fetcher = useCallback(() => getDataPointGroups(fetch), [fetch]);

  const [dataPointGroupsByBuyer, setDataPointGroupsByBuyer] = useState({});
  const [dataPointGroupsByShare, setDataPointGroupsByShare] = useState({});

  const update = useCallback(newDataPointGroups => {
    setDataPointGroups(newDataPointGroups);
    setDataPointGroupsByBuyer(
      groupByArray(R.prop('buyers'))(newDataPointGroups),
    );
    setDataPointGroupsByShare(
      groupByArray(R.prop('shares'))(newDataPointGroups),
    );
  }, []);

  return {
    ...useFetch(fetcher, update),
    dataPointGroups,
    dataPointGroupsByBuyer,
    dataPointGroupsByShare,
  };
}

const DataPointGroups = createContainer(useDataPointGroups);

export default DataPointGroups;
