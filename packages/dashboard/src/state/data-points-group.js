import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from './authentication';

export function useDataPointsGroup() {
  const {fetch} = Authentication.useContainer();
  const [dataPoints, setDataPoints] = useState(null);
  const [fetching, setFetching] = useState(false);

  const fetchDataPointsGroup = useCallback(async () => {
    const response = await fetch(`/data_points_group`);
    if (response.ok) {
      setDataPoints(await response.json());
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
    const dataPoint = await response.json();
    setFetching(false);
    setDataPoints([...dataPoints, dataPoint]);
  }

  async function editDataPointsGroup({id, title, description}) {
    setFetching(true);
    const response = await fetch(`/data_points_group/${id}`, {
      method: 'PUT',
      body: JSON.stringify({title, description}),
    });
    const result = await response.json();
    setFetching(false);
    const index = R.findIndex(cat => cat.id === result.id, dataPoints);
    const editAndSetDataPoints = R.pipe(
      R.update(index, result),
      setDataPoints,
    );
    editAndSetDataPoints(dataPoints);
  }

  async function deleteDataPointsGroup({id}) {
    setFetching(true);
    await fetch(`/data_points_group/${id}`, {
      method: 'DELETE',
    });
    // const result = await response.json();
    setDataPoints(dataPoints.filter(dpg => dpg.id !== id));
    setFetching(false);
  }

  return {
    dataPoints,
    fetching,
    fetchDataPointsGroup,
    createDataPointsGroup,
    editDataPointsGroup,
    deleteDataPointsGroup,
  };
}

const DataPointsGroup = createContainer(useDataPointsGroup);
export default DataPointsGroup;
