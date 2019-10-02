import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import {DUMMY_USER} from '@datawallet/constants/cosmos';
import jsonwebtoken from 'jsonwebtoken';
import {BACK_END_URL} from '@datawallet/constants/urls';

const {searchParams} = new URL(window.location.href);

export function useUser() {
  const [idToken] = useState(
    searchParams.get('id_token') || DUMMY_USER.idToken,
  );

  const data = jsonwebtoken.decode(idToken);
  const [userId] = useState(data.sub);
  const [emails, setEmails] = useState([data.email]);
  const [phones, setPhones] = useState([data.phone]);

  const fetchWithBearer = useCallback(
    (url, options = {}) => {
      const {headers, ...rest} = options;
      return fetch(`${BACK_END_URL}/${url}`, {
        headers: {
          ...(headers || {}),
          Authorization: `Bearer ${idToken}`,
          'Content-Type': 'application/json',
        },
        ...rest,
      });
    },
    [idToken],
  );

  return {
    idToken,
    userId,
    emails,
    phones,
    setEmails,
    setPhones,
    fetch: fetchWithBearer,
  };
}

const User = createContainer(useUser);

export default User;
