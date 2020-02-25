import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function usePaymentMethods() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [paymentMethods, setPaymentMethods] = useState(null);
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

  return {
    paymentMethods,
    fetching,
    fetchPaymentMethods,
  };
}

const PaymentMethods = createContainer(usePaymentMethods);

export default PaymentMethods;
