import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import DataDisplayOrder from './data-display-order';
import Company from './company';
import Authentication from './authentication';

export function useDataPointsGroup() {
  const {fetch} = Authentication.useContainer();
  const [dataPoints, setDataPoints] = useState({});
  const [allDataPoints, setAllDataPoints] = useState(null);
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
    createDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const [fetching, setFetching] = useState(false);
  const {company} = Company.useContainer();

  const fetchDataPointsGroup = useCallback(async () => {
    const response = await fetch(`/data_points_group`);
    if (response.ok) {
      const result = await response.json();

      const objResult = R.mergeAll(result.map(dpg => ({[dpg.id]: dpg})));

      setAllDataPoints(result);
      setDataPoints(objResult);
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch]);

  async function createDataPointsGroup(dataPointGroup) {
    setFetching(true);
    const response = await fetch(`/data_points_group`, {
      method: 'POST',
      body: JSON.stringify(dataPointGroup),
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      setDataPoints(R.merge({[result.id]: result}, dataPoints));
      await editDataDisplayOrder({
        companyId: company.id,
        dataPointsGroup: result.id,
      });
    } else {
      throw new Error(result.error);
    }
  }

  async function editDataPointsGroup({id, title, description}) {
    setFetching(true);
    const response = await fetch(`/data_points_group/${id}`, {
      method: 'PUT',
      body: JSON.stringify({title, description}),
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      setDataPoints({...dataPoints, [id]: result});
    } else {
      throw new Error(result.error);
    }
  }

  async function deleteDataPointsGroup({id}) {
    setFetching(true);
    const response = await fetch(`/data_points_group/${id}`, {
      method: 'DELETE',
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      await createDataDisplayOrder({
        companyId: company.id,
        list: dataDisplayOrder.dataPointsGroup.filter(dpg => dpg !== id),
        dataKey: 'dataPointsGroup',
      });
      setDataPoints(R.omit([id], dataPoints));
    } else {
      throw new Error(result.error);
    }
  }

  return {
    dataPoints,
    allDataPoints,
    fetching,
    fetchDataPointsGroup,
    createDataPointsGroup,
    editDataPointsGroup,
    deleteDataPointsGroup,
  };
}

const DataPointsGroup = createContainer(useDataPointsGroup);
export default DataPointsGroup;
