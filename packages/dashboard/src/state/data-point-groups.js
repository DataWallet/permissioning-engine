import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import DataDisplayOrder from './data-display-order';
import Company from './company';
import Authentication from './authentication';

export function useDataPointGroups() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [dataPointGroups, setDataPointGroups] = useState({});
  const [allDataPointGroups, setAllDataPointGroups] = useState(null);
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const [fetching, setFetching] = useState(false);
  const {company} = Company.useContainer();
  const {fetchDataDisplayOrder} = DataDisplayOrder.useContainer();

  useEffect(() => {
    if (!authenticated && Object.keys(dataPointGroups).length) {
      setDataPointGroups({});
      setAllDataPointGroups(null);
    }
  }, [authenticated, dataPointGroups]);

  const fetchDataPointGroups = useCallback(async () => {
    const response = await fetch(`/data_point_groups`);
    if (response.ok) {
      const result = await response.json();

      const objResult = R.mergeAll(result.map(dpg => ({[dpg.id]: dpg})));

      setAllDataPointGroups(result);
      setDataPointGroups(objResult);
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch]);

  async function createDataPointGroups(dataPointGroup) {
    setFetching(true);
    const response = await fetch(`/data_point_groups`, {
      method: 'POST',
      body: JSON.stringify(dataPointGroup),
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      await fetchDataDisplayOrder();
      setDataPointGroups(R.merge({[result.id]: result}, dataPointGroups));
    } else {
      throw new Error(result.error);
    }
  }

  async function editDataPointGroups({
    id,
    title,
    description,
    dataSources,
    ccpaPITag,
    optInByDefault,
    warningMessage,
    requiredMessage,
  }) {
    setFetching(true);
    const response = await fetch(`/data_point_groups/${id}`, {
      method: 'PUT',
      body: JSON.stringify({
        title,
        description,
        dataSources,
        ccpaPITag,
        optInByDefault,
        warningMessage,
        requiredMessage,
      }),
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      setDataPointGroups({...dataPointGroups, [id]: result});
    } else {
      throw new Error(result.error);
    }
  }

  async function deleteDataPointGroups({id}) {
    setFetching(true);
    const response = await fetch(`/data_point_groups/${id}`, {
      method: 'DELETE',
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      await editDataDisplayOrder({
        companyId: company.id,
        list: dataDisplayOrder.dataPointGroups.filter(dpg => dpg !== id),
        dataKey: 'dataPointGroups',
      });
      setDataPointGroups(R.omit([id], dataPointGroups));
    } else {
      throw new Error(result.error);
    }
  }

  return {
    dataPointGroups,
    allDataPointGroups,
    fetching,
    fetchDataPointGroups,
    createDataPointGroups,
    editDataPointGroups,
    deleteDataPointGroups,
  };
}

const DataPointGroups = createContainer(useDataPointGroups);
export default DataPointGroups;
