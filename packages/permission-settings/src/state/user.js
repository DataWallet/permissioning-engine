import {useState} from 'react';
import {createContainer} from 'unstated-next';

export function useUser() {
  const [userId] = useState('patricio');
  return {
    userId,
    emails: ['jojo@datawallet.com'],
    phones: ['+49123456789'],
  };
}

const User = createContainer(useUser);

export default User;
