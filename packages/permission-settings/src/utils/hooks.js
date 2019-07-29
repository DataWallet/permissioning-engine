import {useEffect, useState} from 'react';
import fetchFakeApi, { getUseCaseCategory, getUseCaseCategories } from '../data/fake-api';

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

export function useFetchFakeApi(path, delay = 200) {
  const [response, setResponse] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setFetching(true);
    const fetchData = () =>
      fetchFakeApi(path, delay)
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

export function useGetUseCaseCategory(useCaseCategoryId) {
  const [response, setResponse] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setFetching(true);
    const fetchData = () =>
        getUseCaseCategory(useCaseCategoryId)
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

export function useGetUseCaseCategories() {
  const [response, setResponse] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setFetching(true);
    const fetchData = () =>
        getUseCaseCategories()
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