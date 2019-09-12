import {useState, useEffect} from 'react';

export default function useDeferredValue(startValue, endValue, delayInMs) {
  const [value, setValue] = useState(startValue);

  useEffect(() => {
    function tick() {
      setValue(endValue);
    }
    if (delayInMs !== null) {
      const id = setTimeout(tick, delayInMs);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [endValue, delayInMs]);

  return value;
}
