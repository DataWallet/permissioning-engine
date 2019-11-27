import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function useDataDisplayOrder() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [dataDisplayOrder, setDataDisplayOrder] = useState(null);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!authenticated && dataDisplayOrder) {
      setDataDisplayOrder(null);
    }
  }, [authenticated, dataDisplayOrder]);

  const fetchDataDisplayOrder = useCallback(async () => {
    const response = await fetch(`/data_display_order`);
    if (response.ok) {
      setDataDisplayOrder(await response.json());
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch]);

  async function editDataDisplayOrder({companyId, dataKey, list}) {
    setFetching(true);
    const response = await fetch(`/data_display_order`, {
      method: 'PUT',
      body: JSON.stringify({companyId, [dataKey]: list}),
    });
    const result = await response.json();
    setFetching(false);
    setDataDisplayOrder(result);
  }

  return {
    dataDisplayOrder,
    editDataDisplayOrder,
    fetchDataDisplayOrder,
    fetching,
  };
}

const DataDisplayOrder = createContainer(useDataDisplayOrder);
export default DataDisplayOrder;
