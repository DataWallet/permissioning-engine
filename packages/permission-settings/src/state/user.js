import {useState} from 'react';
import {createContainer} from 'unstated-next';
import {DUMMY_USER} from '@datawallet/constants/cosmos';

export function useUser() {
  const [userId] = useState(DUMMY_USER.id);
  const [emails] = useState([DUMMY_USER.email]);
  const [phones] = useState([DUMMY_USER.phone]);

  return {
    userId,
    emails,
    phones,
  };
}

const User = createContainer(useUser);

export default User;
