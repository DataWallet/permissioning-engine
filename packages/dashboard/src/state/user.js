import {useState} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';
import fetch from '../services/fetch';

export function useUser() {
  const {session, logout} = Authentication.useContainer();
  const [user, setUser] = useState(null);
  const [fetching, setFetching] = useState(false);

  async function fetchUser() {
    setFetching(true);
    if (!session || !session.token || fetching) {
      return;
    }

    try {
      const response = await fetch(`user`, {
        headers: {
          Authorization: `Bearer ${session.token}`,
        },
      });

      if (response.ok) {
        setUser(await response.json());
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
    user,
    fetching,
    fetchUser,
  };
}

const User = createContainer(useUser);
export default User;
