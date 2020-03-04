import {useEffect} from 'react';
import Authentication from '../../state/authentication';

export default function Logout() {
  const {logout} = Authentication.useContainer();

  useEffect(() => {
    logout();
  }, [logout]);

  return null;
}
