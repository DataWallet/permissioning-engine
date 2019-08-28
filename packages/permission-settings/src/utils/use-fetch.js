import {useState} from 'react';

export default function useFetch(fetcher, onResponse) {
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState(null);

  const fetch = (...args) => {
    setFetching(true);
    fetcher(...args)
      .then(res => {
        onResponse(res);
        setFetching(false);
        setError(null);
      })
      .catch(err => {
        setError(err);
        setFetching(false);
      });
  };

  return {
    error,
    fetch,
    fetching,
  };
}
