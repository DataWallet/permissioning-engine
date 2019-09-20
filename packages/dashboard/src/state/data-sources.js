import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from './authentication';

export function useDataSources() {
  const {fetch} = Authentication.useContainer();
  const [dataSources, setDataSources] = useState(null);
  const [fetching, setFetching] = useState(false);

  const fetchDataSources = useCallback(async () => {
    const response = await fetch(`/data_sources`);
    if (response.ok) {
      setDataSources(await response.json());
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch]);

  async function createDataSource(dataSource) {
    setFetching(true);
    const response = await fetch(`/data_sources`, {
      method: 'POST',
      body: JSON.stringify(dataSource),
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      setDataSources(R.append(result, dataSources));
    } else {
      throw new Error(result.error);
    }
  }

  async function editDataSource({id, name, description}) {
    setFetching(true);
    const response = await fetch(`/data_sources/${id}`, {
      method: 'PUT',
      body: JSON.stringify({name, description}),
    });
    const dataSource = await response.json();
    setFetching(false);
    if (response.ok) {
      const index = R.findIndex(ds => ds.id === id, dataSources);
      const editAndSetDataSources = R.pipe(
        R.update(index, dataSource),
        setDataSources,
      );
      editAndSetDataSources(dataSources);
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
      setDataSources(dataSources.filter(ds => ds.id !== result));
    } else {
      throw new Error(result.error);
    }
  }

  return {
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
