import {useState} from 'react';
import {createContainer} from 'unstated-next';
import {getUseCaseCategories} from '../services/use-cases';
import useFetch from '../utils/use-fetch';

export function useUseCaseCategories() {
  const [categories, setCategories] = useState(null);
  return {
    categories,
    ...useFetch(getUseCaseCategories, setCategories),
  };
}

const UseCaseCategories = createContainer(useUseCaseCategories);

export default UseCaseCategories;
