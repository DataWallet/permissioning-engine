import {useState, useCallback} from 'react';
import * as R from 'ramda';

/**
 * @template T
 * @param {(...any) => Promise<T>} fetcher
 * @param {(arg0: T) => void} onResponse
 */
export default function useFetch(fetcher, onResponse = R.always(null)) {
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState(null);

  const fetch = useCallback(
    (...args) => {
      setFetching(true);
      return fetcher(...args)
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
