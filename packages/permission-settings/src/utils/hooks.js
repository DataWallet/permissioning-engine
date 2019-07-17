import {useEffect, useState} from 'react';
import fetchFakeApi from '../data/fake-api';

export function useFetch(url, options) {
  const [response, setResponse] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setFetching(true);
    const fetchData = () =>
      fetch(url, options)
        .then(res => res.json())
        .then(res => {
          setResponse(res);
          setFetching(false);
        })
        .catch(err => {
          setError(err);
          setFetching(false);
        });

    fetchData();
  }, []);

  return {response, fetching, error};
}

export function useFetchFakeApi(path) {
  const [response, setResponse] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setFetching(true);
    const fetchData = () =>
      fetchFakeApi(path)
        .then(res => {
          setResponse(res);
          setFetching(false);
        })
        .catch(err => {
          setError(err);
          setFetching(false);
        });

    fetchData();
  }, []);

  return {response, fetching, error};
}
