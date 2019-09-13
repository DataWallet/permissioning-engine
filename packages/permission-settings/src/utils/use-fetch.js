import {useState, useCallback} from 'react';

export default function useFetch(fetcher, onResponse) {
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState(null);

  const fetch = useCallback(
    (...args) => {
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
    },
    [fetcher, onResponse],
  );

  return {
    error,
    fetch,
    fetching,
  };
}
