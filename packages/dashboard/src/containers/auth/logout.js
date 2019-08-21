import {useEffect, useState} from 'react';

export default function Logout({onLoad}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) {
      onLoad();
      setLoaded(true);
    }
  });

  return null;
}
