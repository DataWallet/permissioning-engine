import {useState} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';
import User from './user';
import fetch from '../services/fetch';

export function useCompany() {
  const {session, logout} = Authentication.useContainer();
  const {user} = User.useContainer();
  const [company, setCompany] = useState(null);
  const [fetching, setFetching] = useState(false);

  async function fetchCompany() {
    setFetching(true);
    if (!user || fetching) {
      return;
    }

    try {
      const response = await fetch(`companies/${user.companyId}`, {
        headers: {
          Authorization: `Bearer ${session.token}`,
        },
      });

      if (response.ok) {
        setCompany(await response.json());
      } else {
        const errResponse = await response.json();
        throw new Error(errResponse.error);
      }
    } catch (err) {
      logout();
    } finally {
      setFetching(false);
    }
  }

  return {
    company,
    fetching,
    fetchCompany,
  };
}

const Company = createContainer(useCompany);
export default Company;
