import {useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import User from './user';
import useFetch from '../utils/use-fetch';
import {
  getDataPointGroups,
  optOutFromSale,
  optInToSale,
} from '../services/data-point-groups';

const groupByArray = keysFn =>
  R.reduce((acc, item) => {
    const categories = keysFn(item);
    const res = {...acc};
    // eslint-disable-next-line no-restricted-syntax
    for (const category of categories) {
      if (!(category.id in res)) {
        res[category.id] = {
          category,
          items: [],
        };
      }
      res[category.id].items.push(item);
    }
    return res;
  }, {});

export function useDataPointGroups() {
  const {fetch, userId} = User.useContainer();

  const [dataPointGroups, setDataPointGroups] = useState([]);

  const fetcher = useCallback(() => getDataPointGroups(fetch), [fetch]);

  const [dataPointGroupsByBuyer, setDataPointGroupsByBuyer] = useState({});
  const [dataPointGroupsByShare, setDataPointGroupsByShare] = useState({});

  const update = useCallback(newDataPointGroups => {
    const evolved = newDataPointGroups.map(dpg => ({
      ...dpg,
      buyers: R.filter(R.propEq('type', 'buyers'))(dpg.businessCategories),
      shares: R.filter(R.propEq('type', 'shares'))(dpg.businessCategories),
    }));
    setDataPointGroups(newDataPointGroups);
    setDataPointGroupsByBuyer(groupByArray(R.prop('buyers'))(evolved));
    setDataPointGroupsByShare(groupByArray(R.prop('shares'))(evolved));
  }, []);

  async function toggle({optedIn, publicId, id}) {
    if (optedIn) {
      await optOutFromSale(userId, [{publicId, id}], fetch);
    } else {
      await optInToSale(userId, [{publicId, id}], fetch);
    }
  }

  return {
    ...useFetch(fetcher, update),
    dataPointGroups,
    dataPointGroupsByBuyer,
    dataPointGroupsByShare,
    toggle,
  };
}

const DataPointGroups = createContainer(useDataPointGroups);

export default DataPointGroups;
