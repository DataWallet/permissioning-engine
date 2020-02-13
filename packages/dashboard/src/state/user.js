import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

const PAGES_KEY = 'D.A.S.H.B.O.A.R.D/pages';
function hasViewedPage(page) {
  const hasViewed = JSON.parse(localStorage.getItem(`${PAGES_KEY}/${page}`));
  if (hasViewed) {
    return true;
  }

  return false;
}

function viewPage(page) {
  if (hasViewedPage(page)) {
    return;
  }
  localStorage.setItem(`${PAGES_KEY}/${page}`, Date.now());
}
export function useUser() {
  const {fetch, logout} = Authentication.useContainer();
  const [user, setUser] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [hasViewedDevelopersPage, setHasViewedDeveloperPage] = useState(
    hasViewedPage('developers'),
  );

  const viewDevelopersPage = useCallback(() => {
    viewPage('developers');
    setHasViewedDeveloperPage(true);
  });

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

    hasViewedDevelopersPage,
    viewDevelopersPage,
  };
}

const User = createContainer(useUser);
export default User;
