import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

const FIRST_LOGIN_KEY = 'D.A.S.H.B.O.A.R.D/firstLogin';
function readFirstLogin() {
  return !localStorage.getItem(FIRST_LOGIN_KEY);
}
function setLocalFirstLogin() {
  localStorage.setItem(FIRST_LOGIN_KEY, false);
}

export function useUser() {
  const {fetch, logout} = Authentication.useContainer();
  const [user, setUser] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [firstLogin, setFirstLogin] = useState(readFirstLogin());

  useEffect(() => {
    if (!firstLogin) {
      setLocalFirstLogin();
    }
  }, [firstLogin]);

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
    firstLogin,
    setFirstLogin,
  };
}

const User = createContainer(useUser);
export default User;
