import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import {getUseCaseCategories} from '../services/use-cases';
import useFetch from '../utils/use-fetch';
import {useUser} from './user';

export function useUseCaseCategories() {
  const {fetch} = useUser();
  const [categories, setCategories] = useState(null);
  const fetcher = useCallback(() => getUseCaseCategories(fetch), [fetch]);
  return {
    categories,
    ...useFetch(fetcher, setCategories),
  };
}

const UseCaseCategories = createContainer(useUseCaseCategories);

export default UseCaseCategories;
