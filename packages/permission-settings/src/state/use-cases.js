import {useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import User from './user';
import useFetch from '../utils/use-fetch';
import {getAllUseCases} from '../services/use-cases';

export function useUseCases() {
  const {fetch} = User.useContainer();
  const [useCases, setUseCases] = useState([]);

  const fetcher = useCallback(() => getAllUseCases(fetch), [fetch]);

  return {
    ...useFetch(fetcher, setUseCases),
    useCases,
  };
}

const UseCases = createContainer(useUseCases);

export default UseCases;
