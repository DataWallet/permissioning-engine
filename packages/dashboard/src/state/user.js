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
      console.log(e); // eslint-disable-line
    } finally {
      setFetching(false);
    }
  }, [fetch, logout]);

  const update = useCallback(
    async updates => {
      const response = await fetch(`user`, {
        method: 'PUT',
        body: JSON.stringify(updates),
      });
      if (response.ok) {
        setUser(await response.json());
      } else {
        const errResponse = await response.json();
        throw new Error(errResponse.error);
      }
    },
    [fetch],
  );

  return {
    user,
    fetching,
    fetchUser,
    update,
  };
}

const User = createContainer(useUser);
export default User;
