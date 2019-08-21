import {useState} from 'react';
import {createContainer} from 'unstated-next';

export function useUser() {
  const [userId] = useState('jsmith');
  const [emails] = useState(['jsmith@datawallet.com']);
  const [phones] = useState(['+4915730707207']);

  return {
    userId,
    emails,
    phones,
  };
}

const User = createContainer(useUser);

export default User;
