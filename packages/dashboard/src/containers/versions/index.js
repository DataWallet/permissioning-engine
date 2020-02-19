/* eslint-disable no-return-assign */
import React, {useState, useEffect, useCallback} from 'react';
import {Route, Redirect} from 'react-router-dom';
import {withRouter} from 'react-router';
import * as R from 'ramda';

import useInterval from '@datawallet/ui/hooks/use-interval';

import Versions from '@datawallet/ui/screens/admin/versions';
import Content from '@datawallet/ui/components/dashboard/content';
import ListView from '@datawallet/ui/screens/admin/versions/list-view';
import Deploy from '@datawallet/ui/screens/admin/versions/draft-diff';
import {ONBOARDING_ENDED_MODAL} from '@datawallet/constants/onboarding';

import {objectDiff, genericDiff} from '../../utils/versions-diff';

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
function DeployContainer({
  match: {params},
  history: {push: redirect},
  setOnBoardingStep,
  setTourOpen,
  setTourEndedModal,
  tourEnded,
}) {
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
    if (params.tab !== 'new') {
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

    const sortItemsByDisplayOrder = ({
      items,
      prevItems,
      displayOrder,
      prevDisplayOrder,
      itemName,
    }) => {
      const itemsDisplayOrder = (displayOrder || {})[itemName] || [];
      const prevItemsDisplayOrder = (prevDisplayOrder || {})[itemName] || [];
      const sortedItems = itemsDisplayOrder.map(d => items[d]);
      const sortedPreviousItems = prevItemsDisplayOrder.map(d =>
        prevItems.find(c => c.id === d),
      );
      return {sortedItems, sortedPreviousItems};
    };

    const {
      sortedItems: sortedCategories,
      sortedPreviousItems: sortedPreviousCategories,
    } = sortItemsByDisplayOrder({
      items: categories,
      prevItems: prevCategories,
      displayOrder: dataDisplayOrder,
      prevDisplayOrder: prevDataDisplayOrder,
      itemName: 'useCaseCategories',
    });

    const categoriesDiff = genericDiff(
      sortedCategories,
      sortedPreviousCategories,
    );
    const {
      sortedItems: sortedDPGs,
      sortedPreviousItems: sortedPreviousDPGs,
    } = sortItemsByDisplayOrder({
      items: dataPointGroups,
      prevItems: prevDataPointGroups,
      displayOrder: dataDisplayOrder,
      prevDisplayOrder: prevDataDisplayOrder,
      itemName: 'dataPointGroups',
    });
    const dataPointGroupsDiff = genericDiff(sortedDPGs, sortedPreviousDPGs);
    const {
      sortedItems: sortedDataSources,
      sortedPreviousItems: sortedPreviousDataSources,
    } = sortItemsByDisplayOrder({
      items: dataSources,
      prevItems: prevDataSources,
      displayOrder: dataDisplayOrder,
      prevDisplayOrder: prevDataDisplayOrder,
      itemName: 'dataSources',
    });
    const dataSourcesDiff = genericDiff(
      sortedDataSources,
      sortedPreviousDataSources,
    );
    const sortedUseCasesObj = {};
    const sortedPreviousUseCasesObj = {};
    const useCasesWithExludedKeysDPGs = R.map(
      uc => ({
        ...uc,
        dataPointGroups: R.map(
          dpg => ({id: dpg.id, name: dpg.name}),
          uc.dataPointGroups,
        ),
      }),
      R.values(allUseCases),
    );
    sortedCategories.forEach(
      c =>
        (sortedUseCasesObj[c.id] = c.useCasesDisplayOrder.map(
          ucId => allUseCases[ucId],
        )),
    );
    const previousUseCasesWithExludedKeysDPGs = R.map(
      uc => ({
        ...uc,
        dataPointGroups: R.map(
          dpg => ({id: dpg.id, name: dpg.name}),
          uc.dataPointGroups,
        ),
      }),
      prevUseCases || [],
    );
    sortedCategories.forEach(
      c =>
        (sortedUseCasesObj[c.id] = c.useCasesDisplayOrder.map(ucId =>
          useCasesWithExludedKeysDPGs.find(uc => uc.id === ucId),
        )),
    );
    sortedPreviousCategories.forEach(
      c =>
        (sortedPreviousUseCasesObj[c.id] = c.useCasesDisplayOrder.map(ucId =>
          previousUseCasesWithExludedKeysDPGs.find(uc => uc.id === ucId),
        )),
    );

    const useCasesDiffs = R.keys(sortedUseCasesObj).map(key => {
      return genericDiff(
        sortedUseCasesObj[key],
        sortedPreviousUseCasesObj[key],
      );
    });

    const useCasesDiff = R.flatten(useCasesDiffs);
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
    if (!tourEnded) {
      localStorage.setItem(ONBOARDING_ENDED_MODAL, true);
      setOnBoardingStep(9);
      setTourEndedModal(true);
      setTourOpen(false);
      redirect('/settings/developers/snippet');
    } else {
      redirect('/deploy/versions', {tab: 'versions'});
      notify({message: 'Deployment is in progress!', type: 'SUCCESS'});
    }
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
    new: (
      <Deploy
        onInputChange={onInputChange}
        description={form.description}
        diff={diff}
        draftJson={draftJson}
        dataDisplayOrder={dataDisplayOrder}
        businessCategories={businessCategories}
        onDeployClick={onDeploy}
        deploying={fetchingDraft}
        ready={!fetchingEverything}
        setTourOpen={setTourOpen}
      />
    ),
    developers: () => null,
  };

  return (
    <Content>
      <Versions drafts={drafts}>
        <Route
          exact
          path="/deploy/:tab"
          render={({match}) => {
            const component = Components[match.params.tab];
            if (!component) {
              return <Redirect to="/deploy/new" />;
            }
            return <>{component}</>;
          }}
        />
      </Versions>
    </Content>
  );
}

export default withRouter(DeployContainer);
