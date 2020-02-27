import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function usePaymentMethods() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [paymentMethods, setPaymentMethods] = useState(null);
  const [sources, setSources] = useState(null);

  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!authenticated && paymentMethods) {
      setPaymentMethods(null);
    }
  }, [authenticated, paymentMethods, setPaymentMethods]);

  const fetchPaymentMethods = useCallback(async () => {
    setFetching(true);
    const response = await fetch('/payment_methods');
    if (response.ok) {
      const result = await response.json();
      setFetching(false);
      setPaymentMethods(result);
    } else {
      const errResponse = await response.json();
      setFetching(false);
      throw new Error(errResponse.error);
    }
  }, [fetch, setPaymentMethods]);

  const fetchSources = useCallback(async () => {
    const response = await fetch('/sources');
    if (response.ok) {
      setSources(await response.json());
    }
  }, [fetch, setSources]);

  const deleteSource = useCallback(
    async id => {
      const response = await fetch('/sources', {
        method: 'DELETE',
        body: JSON.stringify({id}),
      });
      if (response.ok) {
        setSources(sources.filter(src => src.id !== id));
      }
    },
    [fetch, setSources, sources],
  );

  return {
    paymentMethods,
    fetching,
    fetchPaymentMethods,
    sources,
    fetchSources,
    deleteSource,
  };
}

const PaymentMethods = createContainer(usePaymentMethods);

export default PaymentMethods;
