import {useState} from 'react';
import {createContainer} from 'unstated-next';
import {DUMMY_USER} from '@datawallet/constants/cosmos';

const {searchParams} = new URL(window.location.href);

export function useUser() {
  const [userId] = useState(searchParams.get('uid') || DUMMY_USER.id);
  const [emails, setEmails] = useState(
    searchParams.get('uid') ? [] : [DUMMY_USER.email],
  );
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
