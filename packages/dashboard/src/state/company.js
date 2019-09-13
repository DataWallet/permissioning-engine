import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';
import User from './user';

export function useCompany() {
  const {fetch} = Authentication.useContainer();
  const {user} = User.useContainer();
  const [company, setCompany] = useState(null);
  const [fetching, setFetching] = useState(false);

  const fetchCompany = useCallback(async () => {
    if (!user || fetching || company) {
      return;
    }
    setFetching(true);

    try {
      const response = await fetch(`companies/${user.companyId}`);
      if (response.ok) {
        setCompany(await response.json());
      } else {
        const errResponse = await response.json();
        throw new Error(errResponse.error);
      }
    } finally {
      setFetching(false);
    }
  }, [fetch, fetching, user, company]);

  return {
    company,
    fetching,
    fetchCompany,
  };
}

const Company = createContainer(useCompany);
export default Company;
