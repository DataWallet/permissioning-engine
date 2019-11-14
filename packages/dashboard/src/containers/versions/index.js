import React, {useState, useEffect, useCallback} from 'react';
import {Route, Redirect} from 'react-router-dom';
import {withRouter} from 'react-router';
import * as R from 'ramda';

import Versions from '@datawallet/ui/screens/admin/versions';
import Content from '@datawallet/ui/components/dashboard/content';
import ListView from '@datawallet/ui/screens/admin/versions/list-view';
import Deploy from '@datawallet/ui/screens/admin/versions/draft-diff';

import {itemsDiff, useCaseDiff as ucDiff} from '../../utils/versions-diff';

import Company from '../../state/company';
import UseCaseState from '../../state/use-cases';
import UseCaseCategories from '../../state/use-case-categories';
import DataPointGroups from '../../state/data-point-groups';
import DataSources from '../../state/data-sources';
import DataDisplayOrder from '../../state/data-display-order';
import DraftState from '../../state/draft';
import Notification from '../../state/notifications';

const DEFAULT_FORM = {description: ''};
const DEFAULT_DIFF = {
  categories: [],
  dataPointGroups: [],
  dataSources: [],
  useCases: [],
};
function DeployContainer({history: {push: redirect}}) {
  const {notify} = Notification.useContainer();
  const {company} = Company.useContainer();
  const {categories, fetchCategories} = UseCaseCategories.useContainer();
  const {allUseCases, fetchAllUseCases} = UseCaseState.useContainer();
  const {
    dataPointGroups,
    fetchDataPointGroups,
  } = DataPointGroups.useContainer();
  const {dataSources, fetchDataSources} = DataSources.useContainer();
  const {
    dataDisplayOrder,
    fetchDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const {
    drafts,
    fetchDrafts,
    createDraft,
    restore,
    fetching: fetchingDraft,
  } = DraftState.useContainer();
  const [diff, setDiff] = useState(DEFAULT_DIFF);
  const [form, setForm] = useState(DEFAULT_FORM);
  const fetchEverything = useCallback(() => {
    fetchCategories();
    fetchAllUseCases();
    fetchDataPointGroups();
    fetchDataSources();
    fetchDataDisplayOrder();
  }, [
    fetchCategories,
    fetchAllUseCases,
    fetchDataPointGroups,
    fetchDataSources,
    fetchDataDisplayOrder,
  ]);

  useEffect(() => {
    if (company) {
      fetchDrafts({companyId: company.id});
      fetchEverything();
    }
  }, [company, fetchDrafts, fetchEverything]);

  useEffect(() => {
    const currentDraftId = R.keys(R.pickBy(d => d.current, drafts))[0];
    const currentDraft = drafts[currentDraftId] || {};
    const {
      categories: prevCategories,
      dataPointGroups: prevDataPointGroups,
      dataSources: prevDataSources,
      useCases: prevUseCases,
      dataDisplayOrder: prevDataDisplayOrder,
    } = currentDraft.draftJson || {};

    const categoriesDiff = itemsDiff({
      prevItems: prevCategories || [],
      items: categories || {},
      prevDataDisplayOrder: prevDataDisplayOrder
        ? prevDataDisplayOrder.useCaseCategories
        : [],
      dataDisplayOrder: dataDisplayOrder
        ? dataDisplayOrder.useCaseCategories
        : [],
    });
    const dataPointGroupsDiff = itemsDiff({
      prevItems: prevDataPointGroups || [],
      items: dataPointGroups || {},
      prevDataDisplayOrder: prevDataDisplayOrder
        ? prevDataDisplayOrder.dataPointGroups
        : [],
      dataDisplayOrder: dataDisplayOrder
        ? dataDisplayOrder.dataPointGroups
        : [],
    });
    const dataSourcesDiff = itemsDiff({
      prevItems: prevDataSources || [],
      items: dataSources || {},
      prevDataDisplayOrder: prevDataDisplayOrder
        ? prevDataDisplayOrder.dataSources
        : [],
      dataDisplayOrder: dataDisplayOrder ? dataDisplayOrder.dataSources : [],
    });
    const useCasesDiff = ucDiff({
      prevUseCases: (prevUseCases || []).map(uc => R.omit(['name'], uc)),
      useCases: allUseCases || {},
      useCaseCategories: categories,
      prevUseCaseCategories: prevCategories,
    });
    setDiff({
      categories: categoriesDiff,
      dataPointGroups: dataPointGroupsDiff,
      dataSources: dataSourcesDiff,
      useCases: useCasesDiff,
    });
  }, [
    drafts,
    categories,
    dataPointGroups,
    dataSources,
    allUseCases,
    dataDisplayOrder,
  ]);

  const onInputChange = evt => {
    setForm({description: evt.target.value});
  };

  const onDeploy = async ({password}) => {
    const {description} = form;
    const draftJson = {
      categories: R.values(categories),
      dataSources: R.values(dataSources),
      dataPointGroups: R.values(dataPointGroups),
      useCases: R.values(allUseCases).map(uc => ({...uc, name: uc.title})),
      dataDisplayOrder,
    };
    await createDraft({
      password,
      description,
      companyId: company.id,
      draftJson,
      draftDiff: diff,
    });
    setForm(DEFAULT_FORM);
    redirect('/history/versions', {tab: 'versions'});
    notify({message: 'Deployed successfully!', type: 'SUCCESS'});
  };

  const handleVersionRestore = async ({password, id}) => {
    await restore({password, versionId: id});
    fetchEverything();
    notify({message: 'Version restored!', type: 'SUCCESS'});
  };

  const Components = {
    versions: (
      <ListView
        data={drafts}
        onRestoreClick={handleVersionRestore}
        fetching={fetchingDraft}
      />
    ),
    deploy: (
      <Deploy
        onInputChange={onInputChange}
        description={form.description}
        diff={diff}
        onDeployClick={onDeploy}
        fetching={fetchingDraft}
      />
    ),
  };

  return (
    <Content>
      <Versions drafts={drafts}>
        <Route
          exact
          path="/history/:tab"
          render={({match}) => {
            const component = Components[match.params.tab];
            if (!component) {
              return <Redirect to="/history/versions" />;
            }
            return <>{component}</>;
          }}
        />
      </Versions>
    </Content>
  );
}

export default withRouter(DeployContainer);
