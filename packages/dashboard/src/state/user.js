import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function useUser() {
  const {fetch} = Authentication.useContainer();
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
        throw new Error(errResponse.error);
      }
    } finally {
      setFetching(false);
    }
  }, [fetch]);

  return {
    user,
    fetching,
    fetchUser,
  };
}

const User = createContainer(useUser);
export default User;
