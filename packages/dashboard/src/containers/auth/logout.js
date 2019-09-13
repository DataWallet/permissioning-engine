import {useEffect} from 'react';

export default function Logout({onLoad}) {
  useEffect(() => {
    onLoad();
  }, [onLoad]);
  return null;
}
