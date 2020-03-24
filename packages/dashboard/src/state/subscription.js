import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function useSubscription() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [subscription, setSubscription] = useState(null);
  const [scheduledSubscription, setScheduledSubscription] = useState(null);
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
      const {active, scheduled} = await response.json();
      setFetching(false);
      setSubscription(active);
      setScheduledSubscription(scheduled);
    } else {
      const errResponse = await response.json();
      setFetching(false);
      throw new Error(errResponse.error);
    }
  }, [fetch, setSubscription]);

  return {
    subscription,
    scheduledSubscription,
    fetching,
    fetchSubscription,
  };
}

const Subscription = createContainer(useSubscription);

export default Subscription;
