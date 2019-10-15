import React, {useState, useEffect} from 'react';
import {Route, Redirect} from 'react-router-dom';
import {withRouter} from 'react-router';
import * as R from 'ramda';

import Versions from '@datawallet/ui/screens/admin/versions';
import Content from '@datawallet/ui/components/dashboard/content';
import ListView from '@datawallet/ui/screens/admin/versions/list-view';
import Deploy from '@datawallet/ui/screens/admin/versions/draft-diff';

import {itemsDiff, useCaseDiff as ucDiff} from '../utils/versions-diff';

import Company from '../state/company';
import UseCaseState from '../state/use-cases';
import UseCaseCategories from '../state/use-case-categories';
import DataPointsGroup from '../state/data-points-group';
import DataSources from '../state/data-sources';
import DataDisplayOrder from '../state/data-display-order';
import DraftState from '../state/draft';

const DEFAULT_FORM = {description: ''};

function DeployContainer({history: {push: redirect}}) {
  const {company} = Company.useContainer();
  const {
    allCategories,
    categories,
    fetchCategories,
  } = UseCaseCategories.useContainer();
  const {allUseCases, fetchAllUseCases} = UseCaseState.useContainer();
  const {
    allDataPoints,
    dataPoints,
    fetchDataPointsGroup,
  } = DataPointsGroup.useContainer();
  const {dataSources, fetchDataSources} = DataSources.useContainer();
  const {fetchDataDisplayOrder} = DataDisplayOrder.useContainer();
  const {drafts, fetchDrafts, createDraft} = DraftState.useContainer();
  const [diff, setDiff] = useState({
    categories: [],
    dataPointsGroup: [],
    dataSources: [],
    useCases: [],
  });
  const [form, setForm] = useState(DEFAULT_FORM);

  useEffect(() => {
    fetchDrafts({companyId: company && company.id});
    if (!allCategories) {
      fetchCategories();
      fetchAllUseCases();
      fetchDataPointsGroup();
      fetchDataSources();
      fetchDataDisplayOrder();
    }
  }, [
    company,
    allCategories,
    fetchDrafts,
    fetchCategories,
    fetchAllUseCases,
    fetchDataPointsGroup,
    fetchDataSources,
    fetchDataDisplayOrder,
  ]);

  useEffect(() => {
    const currentDraftId = R.keys(R.pickBy(d => d.current, drafts))[0];
    const currentDraft = drafts[currentDraftId];
    const currentDraftJson = (currentDraft || {}).draftJson;
    const prevCategories = (currentDraftJson || {}).categories;
    const prevDataPointsGroup = (currentDraftJson || {}).dataPointGroups;
    const prevDataSources = (currentDraftJson || {}).dataSources;
    const prevUseCases = (currentDraftJson || {}).useCases;
    const categoriesDiff = itemsDiff({
      prevItems: prevCategories || [],
      items: categories || {},
    });
    const dataPointsGroupDiff = itemsDiff({
      prevItems: prevDataPointsGroup || [],
      items: dataPoints || {},
    });
    const dataSourcesDiff = itemsDiff({
      prevItems: prevDataSources || [],
      items: dataSources || {},
    });
    const useCasesDiff = ucDiff({
      prevUseCases: prevUseCases || [],
      useCases: allUseCases || {},
    });
    setDiff({
      ...diff,
      categories: categoriesDiff,
      dataPointsGroup: dataPointsGroupDiff,
      dataSources: dataSourcesDiff,
      useCases: useCasesDiff,
    });
  }, [
    allCategories,
    categories,
    allDataPoints,
    dataPoints,
    drafts,
    allUseCases,
    dataSources,
    diff,
  ]);

  const onInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  const onDeploy = () => {
    const {description} = form;
    const draftJson = {
      categories: R.values(categories),
      dataSources: R.values(dataSources),
      dataPointGroups: R.values(dataPoints),
      useCases: R.values(allUseCases),
    };
    createDraft({description, companyId: company.id, draftJson});
    setForm(DEFAULT_FORM);
    redirect('/history/versions');
  };

  const Components = {
    versions: <ListView data={drafts} />,
    deploy: (
      <Deploy
        onInputChange={onInputChange}
        description={form.description}
        diff={diff}
        onDeployClick={onDeploy}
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
