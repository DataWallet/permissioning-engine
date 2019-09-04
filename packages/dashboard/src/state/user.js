import {useState} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function useUser() {
  const {fetch, logout} = Authentication.useContainer();
  const [user, setUser] = useState(null);
  const [fetching, setFetching] = useState(false);

  async function fetchUser() {
    setFetching(true);
    try {
      const response = await fetch(`user`);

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
