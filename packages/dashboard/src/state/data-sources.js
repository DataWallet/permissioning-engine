import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from './authentication';
import DataDisplayOrder from './data-display-order';
import Company from './company';

export function useDataSources() {
  const {fetch, authenticated} = Authentication.useContainer();
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const {company} = Company.useContainer();
  const [dataSources, setDataSources] = useState({});
  const [allDataSources, setAllDataSources] = useState(null);
  const [fetching, setFetching] = useState(false);
  const {fetchDataDisplayOrder} = DataDisplayOrder.useContainer();

  useEffect(() => {
    if (!authenticated && Object.keys(dataSources).length) {
      setDataSources({});
      setAllDataSources(null);
    }
  }, [authenticated, dataSources]);

  const fetchDataSources = useCallback(async () => {
    const response = await fetch(`/data_sources`);
    if (response.ok) {
      const result = await response.json();

      const objResult = R.mergeAll(result.map(ds => ({[ds.id]: ds})));

      setDataSources(objResult);
      setAllDataSources(result);
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch]);

  async function createDataSource(dataSource) {
    setFetching(true);
    const response = await fetch(`/data_sources`, {
      method: 'POST',
      body: JSON.stringify(R.pickBy(Boolean, dataSource)),
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      await fetchDataDisplayOrder();
      setDataSources(R.merge({[result.id]: result}, dataSources));
    } else {
      throw new Error(result.error);
    }
  }

  async function editDataSource({id, ...dataSourceForm}) {
    setFetching(true);
    const response = await fetch(`/data_sources/${id}`, {
      method: 'PUT',
      body: JSON.stringify(R.pickBy(Boolean, dataSourceForm)),
    });
    const dataSource = await response.json();
    setFetching(false);
    if (response.ok) {
      setDataSources({...dataSources, [id]: dataSource});
    } else {
      throw new Error(dataSource.error);
    }
  }

  async function deleteDataSource({id}) {
    setFetching(true);
    const response = await fetch(`/data_sources/${id}`, {
      method: 'DELETE',
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      await editDataDisplayOrder({
        companyId: company.id,
        dataKey: 'dataSources',
        list: dataDisplayOrder.dataSources.filter(ds => ds !== id),
      });
      setDataSources(R.omit([id], dataSources));
    } else {
      throw new Error(result.error);
    }
  }

  return {
    allDataSources,
    dataSources,
    fetching,
    fetchDataSources,
    createDataSource,
    editDataSource,
    deleteDataSource,
  };
}

const DataSources = createContainer(useDataSources);
export default DataSources;
