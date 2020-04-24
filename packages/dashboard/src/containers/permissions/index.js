import React, {useEffect, useCallback} from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import {Grommet} from 'grommet';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import DataBox from '@datawallet/ui/screens/admin/configure/data-box';
import withLayout from '../layout';
import UseCaseCategories from '../../state/use-case-categories';
import UseCaseCategoryUseCases from './use-case-category-use-cases';
import DataDisplayOrder from '../../state/data-display-order';
import Notification from '../../state/notifications';
import Company from '../../state/company';
import Theme from '../../state/theme';
import UseCaseFormContainer from './use-case-form';
import UseCaseCategoryFormContainer from './use-case-category-form';
import SectionFormContainer from '../section-form';

import(/* webpackPrefetch: true */ './use-case-category-form');
import(/* webpackPrefetch: true */ './use-case-category-use-cases');
import(/* webpackPrefetch: true */ './use-case-form');

function Permissions({history: {push: redirect}}) {
  const {company} = Company.useContainer();
  const {revampedTheme} = Theme.useContainer();
  const {
    categories,
    fetchCategories,
    deleteCategory,
  } = UseCaseCategories.useContainer();
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
    fetchDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const {notify} = Notification.useContainer();

  useEffect(() => {
    fetchCategories();
    fetchDataDisplayOrder();
  }, [fetchCategories, fetchDataDisplayOrder]);

  const onDataDragEnd = useCallback(
    ({dataKey, list}) => {
      editDataDisplayOrder({companyId: company.id, list, dataKey});
      notify({message: 'Display order changed successfully!', type: 'SUCCESS'});
    },
    [company.id, editDataDisplayOrder, notify],
  );

  return (
    <Grommet theme={revampedTheme}>
      <Route
        exact
        path="/data-mapping/data-uses"
        render={withLayout(
          useCallback(
            () => (
              <Content>
                <Configure
                  configBoxId={1}
                  data={categories}
                  fetching={
                    !dataDisplayOrder ||
                    !dataDisplayOrder.useCaseCategories.length
                  }
                  dataDisplayOrder={
                    dataDisplayOrder ? dataDisplayOrder.useCaseCategories : []
                  }
                  onDataDragEnd={onDataDragEnd}
                  dataKey="useCaseCategories"
                  dataComponent={props => (
                    <DataBox
                      deleteConfirmationText="Are you sure you want to delete this use case?"
                      {...props}
                    />
                  )}
                  onSectionEditClick={() =>
                    redirect(`/data-mapping/data-uses/section/0`)
                  }
                  onDataEditClick={({id}) =>
                    redirect(
                      `/data-mapping/data-uses/use-case-categories/${id}/use-cases`,
                    )
                  }
                  onDataDeleteClick={({id}) => {
                    deleteCategory({id});
                    notify({
                      message: 'Use case category deleted successfully!',
                      type: 'SUCCESS',
                    });
                  }}
                  sectionTitle="How we use your data"
                  sectionDescription={R.path(
                    ['personalization', 'sections', 0],
                    company,
                  )}
                  translationId="use-case-category"
                  addBtnConfig={{
                    title: 'New category',
                    onClick: () =>
                      redirect(`/data-mapping/data-uses/use-case-categories`),
                  }}
                  tipText="Categories help organise your data permissions into recognisable groups for your users."
                />
              </Content>
            ),
            [
              categories,
              company,
              dataDisplayOrder,
              deleteCategory,
              notify,
              onDataDragEnd,
              redirect,
            ],
          ),
        )}
      />
      <Route
        exact
        path="/data-mapping/data-uses/use-case-categories"
        render={UseCaseCategoryFormContainer}
      />
      <Route
        exact
        path="/data-mapping/data-uses/use-case-categories/:useCaseCategoryId"
        render={UseCaseCategoryFormContainer}
      />
      <Route
        exact
        path="/data-mapping/data-uses/use-case-categories/:useCaseCategoryId/use-cases"
        render={UseCaseCategoryUseCases}
      />
      <Route
        exact
        path="/data-mapping/data-uses/use-case-categories/:useCaseCategoryId/use-cases/form"
        render={UseCaseFormContainer}
      />
      <Route
        exact
        path="/data-mapping/data-uses/use-case-categories/:useCaseCategoryId/use-cases/form/:useCaseId"
        render={UseCaseFormContainer}
      />
      <Route
        exact
        path="/data-mapping/data-uses/section/:sectionId"
        render={() => (
          <SectionFormContainer backURL="/data-mapping/data-uses" />
        )}
      />
    </Grommet>
  );
}

export default withRouter(Permissions);
