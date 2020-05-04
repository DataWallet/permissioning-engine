import {useState, useCallback, useEffect, useMemo} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from './authentication';
import Draft from './draft';
import DataDisplayOrder from './data-display-order';
import Company from './company';

function isDraft(dpg, publishedDs) {
  if (!publishedDs || !dpg) {
    return null;
  }

  const published = publishedDs.find(x => x.id === dpg.id);
  if (!published) {
    return true;
  }

  return R.not(
    R.equals(R.omit(['isDraft'], dpg), R.omit(['isDraft'], published)),
  );
}

export function useDataSources() {
  const {fetch, authenticated} = Authentication.useContainer();
  const {drafts, fetchDrafts} = Draft.useContainer();
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const {company} = Company.useContainer();
  const [dataSources, setDataSources] = useState({});
  const [allDataSources, setAllDataSources] = useState([]);
  const [fetching, setFetching] = useState(false);

  const latest =
    drafts && drafts[Object.keys(drafts).find(key => drafts[key].current)];
  const publishedDs = useMemo(() => latest && latest.draftJson.dataSources, [
    latest,
  ]);

  useEffect(() => {
    if (!authenticated && Object.keys(dataSources).length) {
      setDataSources({});
      setAllDataSources([]);
    }
  }, [authenticated, dataSources]);

  useEffect(() => {
    fetchDrafts();
  }, [fetchDrafts]);

  useEffect(() => {
    if (latest && allDataSources.length) {
      const result = allDataSources.map(ds => ({
        ...ds,
        isDraft: isDraft(ds, publishedDs),
      }));

      const objResult = R.mergeAll(result.map(ds => ({[ds.id]: ds})));
      setDataSources(objResult);
      setAllDataSources(result);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allDataSources.length, latest]);

  const fetchDataSources = useCallback(async () => {
    const response = await fetch(`/data_sources`);
    if (response.ok) {
      const rawResult = await response.json();
      const result = rawResult.map(ds => ({
        ...ds,
        isDraft: isDraft(ds, publishedDs),
      }));

      const objResult = R.mergeAll(result.map(ds => ({[ds.id]: ds})));

      setDataSources(objResult);
      setAllDataSources(result);
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch, publishedDs]);

  async function createDataSource(dataSource) {
    setFetching(true);
    const response = await fetch(`/data_sources`, {
      method: 'POST',
      body: JSON.stringify(dataSource),
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      const ds = {...result, isDraft: true};
      setDataSources(
        R.mergeLeft({
          [result.id]: ds,
        }),
      );
      setAllDataSources(R.append(ds));
    } else {
      throw new Error(result.error);
    }
  }

  async function editDataSource({id, ...dataSourceForm}) {
    setFetching(true);
    const response = await fetch(`/data_sources/${id}`, {
      method: 'PUT',
      body: JSON.stringify(dataSourceForm),
    });
    const dataSource = await response.json();
    setFetching(false);
    if (response.ok) {
      const ds = {
        ...dataSource,
        isDraft: isDraft(dataSource, publishedDs),
      };

      setDataSources(
        R.mergeLeft({
          [id]: ds,
        }),
      );
      setAllDataSources(R.map(x => (x.id === id ? ds : x)));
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
      setAllDataSources(R.filter(x => x.id === id));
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
