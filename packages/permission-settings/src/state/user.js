import {useState} from 'react';
import {createContainer} from 'unstated-next';
import {DUMMY_USER} from '@datawallet/constants/cosmos';

const URL_PARAMS = window.location.search
  .replace(/\?/, '')
  .split('&')
  .map(str => str.split('='))
  .reduce(
    (acc, [prop, value]) => ({
      ...acc,
      [decodeURIComponent(prop)]: decodeURIComponent(value),
    }),
    {},
  );

export function useUser() {
  const [userId] = useState(URL_PARAMS.userId || DUMMY_USER.id);
  const [emails, setEmails] = useState([URL_PARAMS.userId]);
  const [phones, setPhones] = useState([]);

  return {
    userId,
    emails,
    phones,
    setEmails,
    setPhones,
  };
}

const User = createContainer(useUser);

export default User;
