import {useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import User from './user';
import useFetch from '../utils/use-fetch';
import {getBusinessCategories} from '../services/business-categories';
import {optOutFromSale, optInToSale} from '../services/choices';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

export function useBusinessCategories() {
  const {fetch, userId} = User.useContainer();

  const [businessCategories, setBusinessCategories] = useState({
    sale: [],
    share: [],
  });

  const [
    businessCategoriesInProgress,
    setBusinessCategoriesInProgress,
  ] = useState([]);

  const fetcher = useCallback(() => getBusinessCategories(fetch), [fetch]);

  async function toggle({optedIn, publicId, id}) {
    setBusinessCategoriesInProgress(R.pipe(R.concat([id]), R.uniq));

    if (optedIn) {
      await optOutFromSale(userId, [{publicId, id}], fetch);
    } else {
      await optInToSale(userId, [{publicId, id}], fetch);
    }

    await sleep(10000);

    setBusinessCategoriesInProgress(R.filter(R.pipe(R.equals(id), R.not)));
  }

  return {
    ...useFetch(fetcher, setBusinessCategories),
    businessCategories,
    businessCategoriesInProgress,
    toggle,
  };
}

const BusinessCategories = createContainer(useBusinessCategories);

export default BusinessCategories;
