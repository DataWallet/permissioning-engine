import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import User from './user';

export function useMatrix() {
  const {fetch} = User.useContainer();
  const [matrix, setMatrix] = useState([]);
  const [fetching, setFetching] = useState(false);

  const fetchMatrix = useCallback(async () => {
    setFetching(true);
    const response = await fetch(`ccpa/matrix`);
    if (response.ok) {
      const result = await response.json();
      setFetching(false);
      setMatrix(result);
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch]);

  return {
    matrix,
    fetchMatrix,
    fetching,
  };
}

const Matrix = createContainer(useMatrix);
export default Matrix;
