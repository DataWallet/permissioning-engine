import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function useUser() {
  const {fetch, logout} = Authentication.useContainer();
  const [user, setUser] = useState(null);
  const [fetching, setFetching] = useState(false);

  const fetchUser = useCallback(async () => {
    setFetching(true);
    try {
      const response = await fetch(`user`);

      if (response.ok) {
        setUser(await response.json());
      } else {
        const errResponse = await response.json();
        logout(errResponse.error);
      }
    } catch (e) {
      // noop ?
      console.log(e);
    } finally {
      setFetching(false);
    }
  }, [fetch, logout]);

  return {
    user,
    fetching,
    fetchUser,
  };
}

const User = createContainer(useUser);
export default User;
