import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function usePlans() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [plans, setPlans] = useState(null);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!authenticated && plans) {
      setPlans(null);
    }
  }, [authenticated, plans, setPlans]);

  const fetchPlans = useCallback(async () => {
    setFetching(true);
    const response = await fetch('/plans');
    if (response.ok) {
      const result = await response.json();
      setFetching(false);
      setPlans(result);
    } else {
      const errResponse = await response.json();
      setFetching(false);
      throw new Error(errResponse.error);
    }
  }, [fetch, setPlans]);

  return {
    plans,
    fetching,
    fetchPlans,
  };
}

const Plans = createContainer(usePlans);

export default Plans;
