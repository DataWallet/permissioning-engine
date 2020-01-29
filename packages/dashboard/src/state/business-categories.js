import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function useBusinessCategories() {
  const {fetch} = Authentication.useContainer();
  const [businessCategories, setBusinessCategories] = useState(null);

  const fetchBusinessCategories = useCallback(async () => {
    const response = await fetch(`/business_categories`);
    if (response.ok) {
      setBusinessCategories(await response.json());
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch]);

  return {
    businessCategories,
    fetchBusinessCategories,
  };
}

const BusinessCategories = createContainer(useBusinessCategories);
export default BusinessCategories;
