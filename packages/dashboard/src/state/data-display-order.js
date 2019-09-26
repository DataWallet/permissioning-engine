import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function useDataDisplayOrder() {
  const {fetch} = Authentication.useContainer();
  const [dataDisplayOrder, setDataDisplayOrder] = useState(null);
  const [fetching, setFetching] = useState(false);

  const fetchDataDisplayOrder = useCallback(async () => {
    const response = await fetch(`/data_display_order`);
    if (response.ok) {
      setDataDisplayOrder(await response.json());
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch]);

  async function editDataDisplayOrder({
    companyId,
    dataSource,
    dataPointsGroup,
    useCaseCategories,
    useCases,
  }) {
    setFetching(true);
    const response = await fetch(`/data_display_order`, {
      method: 'PUT',
      body: JSON.stringify({
        companyId,
        dataSources: dataSource,
        dataPointsGroup,
        useCaseCategories,
        useCases,
      }),
    });
    const result = await response.json();
    setFetching(false);
    setDataDisplayOrder(result);
  }

  async function createDataDisplayOrder({companyId, dataKey, list}) {
    setFetching(true);
    const response = await fetch(`/data_display_order`, {
      method: 'POST',
      body: JSON.stringify({companyId, [dataKey]: JSON.stringify(list)}),
    });
    const result = await response.json();
    setFetching(false);
    setDataDisplayOrder(result);
  }

  return {
    dataDisplayOrder,
    editDataDisplayOrder,
    createDataDisplayOrder,
    fetchDataDisplayOrder,
    fetching,
  };
}

const DataDisplayOrder = createContainer(useDataDisplayOrder);
export default DataDisplayOrder;
