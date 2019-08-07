import {useState} from 'react';
import {createContainer} from 'unstated-next';

export function useUser() {
  const [userId] = useState('patricio');
  return {
    userId,
  };
}

const User = createContainer(useUser);

export default User;
