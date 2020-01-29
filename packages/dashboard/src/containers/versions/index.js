import React, {useState, useEffect, useCallback} from 'react';
import {Route, Redirect} from 'react-router-dom';
import {withRouter} from 'react-router';
import * as R from 'ramda';

import useInterval from '@datawallet/ui/hooks/use-interval';

import Versions from '@datawallet/ui/screens/admin/versions';
import Content from '@datawallet/ui/components/dashboard/content';
import ListView from '@datawallet/ui/screens/admin/versions/list-view';
import Deploy from '@datawallet/ui/screens/admin/versions/draft-diff';

import {
  itemsDiff,
  useCaseDiff as ucDiff,
  objectDiff,
} from '../../utils/versions-diff';

import Company from '../../state/company';
import UseCaseState from '../../state/use-cases';
import UseCaseCategories from '../../state/use-case-categories';
import DataPointGroups from '../../state/data-point-groups';
import DataSources from '../../state/data-sources';
import BusinessCategories from '../../state/business-categories';
import DataDisplayOrder from '../../state/data-display-order';
import DraftState from '../../state/draft';
import Notification from '../../state/notifications';

const DEFAULT_FORM = {description: ''};
const DEFAULT_DIFF = {
  categories: [],
  dataPointGroups: [],
  dataSources: [],
  useCases: [],
  personalization: {},
  settings: {},
};
const DEFAULT_DRAFT_JSON = {};
function DeployContainer({match: {params}, history: {push: redirect}}) {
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
    fetchBusinessCategories,
    businessCategories,
  } = BusinessCategories.useContainer();
  const {
    drafts,
    fetchDrafts,
    createDraft,
    restore,
    fetching: fetchingDraft,
  } = DraftState.useContainer();
  const [diff, setDiff] = useState(DEFAULT_DIFF);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [draftJson, setDraftJson] = useState(DEFAULT_DRAFT_JSON);
  const [fetchingEverything, setFetchingEverything] = useState(true);
  const fetchEverything = useCallback(async () => {
    setFetchingEverything(true);
    await Promise.all([
      fetchCategories(),
      fetchAllUseCases(),
      fetchDataPointGroups(),
      fetchDataSources(),
      fetchBusinessCategories(),
      fetchDataDisplayOrder(),
    ]);
    setFetchingEverything(false);
  }, [
    fetchCategories,
    fetchAllUseCases,
    fetchDataPointGroups,
    fetchDataSources,
    fetchBusinessCategories,
    fetchDataDisplayOrder,
  ]);

  useInterval(() => {
    if (params.tab !== 'deploy') {
      fetchDrafts();
    }
  }, 5000);

  useEffect(() => {
    if (company) {
      fetchDrafts();
      fetchEverything();
    }
  }, [company, fetchDrafts, fetchEverything]);

  useEffect(() => {
    if (fetchingEverything) {
      return;
    }
    const currentDraftId = R.keys(R.pickBy(d => d.current, drafts))[0];
    const currentDraft = drafts[currentDraftId] || {};
    const {
      categories: prevCategories,
      dataPointGroups: prevDataPointGroups,
      dataSources: prevDataSources,
      useCases: prevUseCases,
      dataDisplayOrder: prevDataDisplayOrder,
      personalization: prevPersonalization,
      settings: prevSettings,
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
      nestedListKey: ['dataSources', 'businessCategories'],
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
    const personalizationDiff = objectDiff({
      prevObject: prevPersonalization || {},
      object: company && company.personalization,
    });
    const settingsDiff = objectDiff({
      prevObject: prevSettings || {},
      object: company && company.settings,
    });

    const newDiff = {
      categories: categoriesDiff,
      dataPointGroups: dataPointGroupsDiff,
      dataSources: dataSourcesDiff,
      useCases: useCasesDiff,
      personalization: personalizationDiff,
      settings: settingsDiff,
    };
    if (!R.equals(diff, newDiff) && Object.keys(newDiff).length) {
      setDiff(newDiff);
      setDraftJson({
        categories: R.values(categories),
        useCases: R.values(allUseCases),
        dataSources: R.values(dataSources),
        businessCategories: R.values(businessCategories),
        dataPointGroups: R.values(dataPointGroups),
        personalization: company.personalization,
        settings: company.settings,
        dataDisplayOrder,
      });
    }
  }, [
    diff,
    drafts,
    categories,
    dataPointGroups,
    dataSources,
    allUseCases,
    dataDisplayOrder,
    company,
    fetchingEverything,
    businessCategories,
  ]);

  const onInputChange = evt => {
    setForm({description: evt.target.value});
  };

  const onDeploy = async ({password}) => {
    if (!password) {
      return;
    }

    const {description} = form;
    await createDraft({
      password,
      description,
      companyId: company.id,
      draftJson,
      draftDiff: diff,
    });
    setForm(DEFAULT_FORM);
    redirect('/history/versions', {tab: 'versions'});
    notify({message: 'Deployment is in progress!', type: 'SUCCESS'});
  };

  const handleVersionRestore = async ({password, id}) => {
    await restore({password, versionId: id});
    fetchEverything();
    notify({message: 'Version is being restored!', type: 'SUCCESS'});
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
        draftJson={draftJson}
        dataDisplayOrder={dataDisplayOrder}
        onDeployClick={onDeploy}
        deploying={fetchingDraft}
        ready={!fetchingEverything}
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
