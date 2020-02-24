import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function useSubscription() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [subscription, setSubscription] = useState(null);
  const [source, setSource] = useState(null);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!authenticated && subscription) {
      setSubscription(null);
    }
  }, [authenticated, subscription, setSubscription]);

  const fetchSubscription = useCallback(async () => {
    setFetching(true);
    const response = await fetch('/subscription');
    if (response.ok) {
      const result = await response.json();
      setFetching(false);
      setSubscription(result);
    } else {
      const errResponse = await response.json();
      setFetching(false);
      throw new Error(errResponse.error);
    }
  }, [fetch, setSubscription]);

  const fetchSource = useCallback(async () => {
    const response = await fetch('/sources');
    if (response.ok) {
      const src = await response.json();
      setSource(src);
    }
  }, [fetch, setSource]);

  const deleteSource = useCallback(
    async id => {
      const response = await fetch('/sources', {
        method: 'DELETE',
        body: JSON.stringify({id}),
      });
      if (response.ok) {
        setSource(null);
      }
    },
    [fetch, setSource],
  );

  return {
    subscription,
    fetching,
    fetchSubscription,
    fetchSource,
    source,
    deleteSource,
  };
}

const Subscription = createContainer(useSubscription);

export default Subscription;
