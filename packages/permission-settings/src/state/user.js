import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import {DUMMY_USER} from '@datawallet/constants/cosmos';
import jsonwebtoken from 'jsonwebtoken';
import {BACK_END_URL} from '@datawallet/constants/urls';

const {searchParams} = new URL(window.location.href);
// todo: should we store this so we stay in the same session. The <Redirect /> loses search params
const token = searchParams.get('id_token') || DUMMY_USER.idToken;
const data = jsonwebtoken.decode(token);

let loggingInPromise;

export function useUser() {
  const [emails, setEmails] = useState([data.email]);
  const [phones, setPhones] = useState([data.phone]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const fetchWithBearer = useCallback(
    async (url, options = {}) => {
      if (!isLoggedIn) {
        if (!loggingInPromise) {
          loggingInPromise = fetch(`${BACK_END_URL}/users/login`, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          });
          setIsLoggedIn(true);
        }
        await loggingInPromise;
      }
      const {headers, ...rest} = options;
      return fetch(`${BACK_END_URL}/${url}`, {
        headers: {
          ...(headers || {}),
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        ...rest,
      });
    },
    [isLoggedIn, setIsLoggedIn],
  );

  const fetchPrivateKey = useCallback(() => {
    return fetchWithBearer('users/private_key');
  }, [fetchWithBearer]);

  return {
    idToken: token,
    userId: data.sub,
    companyId: data.iss,
    emails,
    phones,
    setEmails,
    setPhones,
    fetch: fetchWithBearer,
    fetchPrivateKey,
  };
}

const User = createContainer(useUser);

export default User;
