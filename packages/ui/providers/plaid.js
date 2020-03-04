import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';

function usePlaid({clientName, env, apiVersion, key, product}) {
  const [plaid, setPlaid] = useState(null);
  const [plaidHandler, setPlaidHandler] = useState(null);
  const [plaidLoading, setPlaidLoading] = useState(false);

  const loadPlaid = useCallback(() => {
    if (plaid) {
      return;
    }
    setPlaidLoading(true);
    if (window.Plaid === undefined) {
      const script = document.createElement('script');
      script.id = 'plaid-js';
      script.async = true;
      script.src = 'https://cdn.plaid.com/link/v2/stable/link-initialize.js';

      script.addEventListener('load', () => {
        setPlaid(window.Plaid);
      });
      document.body.appendChild(script);
    } else if (window.Plaid) {
      setPlaid(window.Plaid);
    }
  }, [plaid]);

  const setPlaidCallbacks = useCallback(
    ({onSuccess, onExit}) => {
      if (!plaid) {
        return;
      }

      setPlaidHandler(
        plaid.create({
          clientName,
          env,
          apiVersion,
          key,
          product,
          onSuccess,
          onExit,
        }),
      );
      setPlaidLoading(false);
    },
    [apiVersion, clientName, env, key, plaid, product],
  );

  return {
    plaid,
    loadPlaid,
    plaidHandler,
    plaidLoading,
    setPlaidCallbacks,
  };
}

const Plaid = createContainer(usePlaid);
export default Plaid;
