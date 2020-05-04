import {useState, useCallback, useEffect, useMemo} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Draft from './draft';
import DataDisplayOrder from './data-display-order';
import Company from './company';
import Authentication from './authentication';

function isDraft(dpg, publishedDpgs) {
  if (!publishedDpgs || !dpg) {
    return null;
  }

  const published = publishedDpgs.find(x => x.id === dpg.id);
  // console.log(dpg, publishedDpgs, published);
  if (!published) {
    return true;
  }

  const result = R.not(
    R.equals(
      R.omit(['dataSources', 'isDraft'], dpg),
      R.omit(['dataSources', 'isDraft'], published),
    ),
  );
  return result;
}

export function useDataPointGroups() {
  const {fetch, authenticated} = Authentication.useContainer();
  const {drafts, fetchDrafts} = Draft.useContainer();
  const [dataPointGroups, setDataPointGroups] = useState({});
  const [allDataPointGroups, setAllDataPointGroups] = useState([]);
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const [fetching, setFetching] = useState(false);
  const {company} = Company.useContainer();

  const latest =
    drafts && drafts[Object.keys(drafts).find(key => drafts[key].current)];
  const publishedDpgs = useMemo(
    () =>
      latest &&
      R.map(R.omit(['dataSources']), latest.draftJson.dataPointGroups),
    [latest],
  );

  useEffect(() => {
    if (!authenticated && Object.keys(dataPointGroups).length) {
      setDataPointGroups({});
      setAllDataPointGroups([]);
    }
  }, [authenticated, dataPointGroups]);

  useEffect(() => {
    fetchDrafts();
  }, [fetchDrafts]);

  useEffect(() => {
    if (publishedDpgs && allDataPointGroups.length) {
      const result = allDataPointGroups.map(dpg => ({
        ...dpg,
        isDraft: isDraft(dpg, publishedDpgs),
      }));

      const objResult = R.mergeAll(result.map(dpg => ({[dpg.id]: dpg})));
      setDataPointGroups(objResult);
      setAllDataPointGroups(result);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allDataPointGroups.length, publishedDpgs]);

  const fetchDataPointGroups = useCallback(async () => {
    const response = await fetch(`/data_point_groups`);
    if (response.ok) {
      const rawResult = await response.json();
      const result = rawResult.map(dpg => ({
        ...dpg,
        isDraft: isDraft(dpg, publishedDpgs),
      }));

      const objResult = R.mergeAll(result.map(dpg => ({[dpg.id]: dpg})));

      setDataPointGroups(objResult);
      setAllDataPointGroups(result);
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch, publishedDpgs]);

  async function createDataPointGroups(dataPointGroup) {
    setFetching(true);
    const response = await fetch(`/data_point_groups`, {
      method: 'POST',
      body: JSON.stringify(dataPointGroup),
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      const dpg = {...result, isDraft: true};
      setDataPointGroups(
        R.mergeLeft({
          [result.id]: dpg,
        }),
      );
      setAllDataPointGroups(R.append(dpg));
    } else {
      throw new Error(result.error);
    }
  }

  async function editDataPointGroups({id, ...dataPointGroup}) {
    setFetching(true);
    const response = await fetch(`/data_point_groups/${id}`, {
      method: 'PUT',
      body: JSON.stringify(dataPointGroup),
    });
    setFetching(false);
    const result = await response.json();
    if (response.ok) {
      const dpg = {
        ...result,
        isDraft: isDraft(result, publishedDpgs),
      };

      setDataPointGroups(
        R.mergeLeft({
          [id]: dpg,
        }),
      );
      setAllDataPointGroups(R.map(x => (x.id === id ? dpg : x)));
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
        dataKey: 'dataPointGroups',
        list: dataDisplayOrder.dataPointGroups.filter(ds => ds !== id),
      });
      setDataPointGroups(R.omit([id], dataPointGroups));
      setAllDataPointGroups(R.filter(x => x.id === id));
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
