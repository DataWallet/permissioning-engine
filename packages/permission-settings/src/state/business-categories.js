import {useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import User from './user';
import useFetch from '../utils/use-fetch';
import {
  getBusinessCategories,
  optOutFromSale,
  optInToSale,
} from '../services/business-categories';

export function useBusinessCategories() {
  const {fetch, userId} = User.useContainer();

  const [businessCategories, setBusinessCategories] = useState({
    sale: [],
    share: [],
  });

  const fetcher = useCallback(() => getBusinessCategories(fetch), [fetch]);

  async function toggle({optedIn, publicId, id}) {
    if (optedIn) {
      await optOutFromSale(userId, [{publicId, id}], fetch);
    } else {
      await optInToSale(userId, [{publicId, id}], fetch);
    }
  }

  return {
    ...useFetch(fetcher, setBusinessCategories),
    businessCategories,
    toggle,
  };
}

const BusinessCategories = createContainer(useBusinessCategories);

export default BusinessCategories;
