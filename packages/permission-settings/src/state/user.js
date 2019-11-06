import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import {DUMMY_USER} from '@datawallet/constants/cosmos';
import jsonwebtoken from 'jsonwebtoken';
import {BACK_END_URL} from '@datawallet/constants/urls';

const {searchParams} = new URL(window.location.href);
const token = searchParams.get('id_token') || DUMMY_USER.idToken;
const data = jsonwebtoken.decode(token);

export function useUser() {
  const [emails, setEmails] = useState([data.email]);
  const [phones, setPhones] = useState([data.phone]);

  const fetchWithBearer = useCallback((url, options = {}) => {
    const {headers, ...rest} = options;
    return fetch(`${BACK_END_URL}/${url}`, {
      headers: {
        ...(headers || {}),
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      ...rest,
    });
  }, []);

  return {
    idToken: token,
    userId: data.sub,
    companyId: data.iss,
    emails,
    phones,
    setEmails,
    setPhones,
    fetch: fetchWithBearer,
  };
}

const User = createContainer(useUser);

export default User;
