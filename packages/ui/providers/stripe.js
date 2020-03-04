import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';

function useStripe({pubKey}) {
  const [stripe, setStripe] = useState(null);

  const loadStripe = useCallback(() => {
    if (stripe) {
      return;
    }
    if (window.Stripe === undefined) {
      const script = document.createElement('script');
      script.id = 'stripe-js';
      script.async = true;
      script.src = 'https://js.stripe.com/v3/';

      script.addEventListener('load', () => {
        setStripe(window.Stripe(pubKey));
      });
      document.body.appendChild(script);
    } else if (window.Stripe) {
      setStripe(window.Stripe(pubKey));
    }
  }, [pubKey, stripe]);

  return {
    stripe,
    loadStripe,
  };
}

const Stripe = createContainer(useStripe);
export default Stripe;
