import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function useInvoices() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [invoices, setInvoices] = useState(null);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!authenticated && invoices) {
      setInvoices(null);
    }
  }, [authenticated, invoices, setInvoices]);

  const fetchInvoices = useCallback(async () => {
    setFetching(true);
    const response = await fetch('/invoices');
    if (response.ok) {
      const result = await response.json();
      setFetching(false);
      setInvoices(result);
    } else {
      const errResponse = await response.json();
      setFetching(false);
      throw new Error(errResponse.error);
    }
  }, [fetch, setInvoices]);

  return {
    invoices,
    fetching,
    fetchInvoices,
  };
}

const Invoices = createContainer(useInvoices);

export default Invoices;
