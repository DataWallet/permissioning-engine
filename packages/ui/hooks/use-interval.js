import {useEffect, useRef} from 'react';
import noop from 'lodash/noop';

export default function useInterval(callback, delayInMs) {
  const savedCallback = useRef(noop);

  // Remember the latest callback.
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Set up the interval.
  useEffect(() => {
    function tick() {
      savedCallback.current();
    }
    if (delayInMs !== null) {
      const id = setInterval(tick, delayInMs);
      return () => clearInterval(id);
    }
    return undefined;
  }, [delayInMs]);
}
