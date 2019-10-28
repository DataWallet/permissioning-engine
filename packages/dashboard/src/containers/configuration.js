import React, {useEffect} from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import DataBox from '@datawallet/ui/screens/admin/configure/data-box';
import UseCaseCategories from '../state/use-case-categories';
import UseCaseCategoryUseCases from './use-case-category-use-cases';
import DataPointGroups from '../state/data-point-groups';
import DataSources from '../state/data-sources';
import DataDisplayOrder from '../state/data-display-order';
import User from '../state/user';
import Company from '../state/company';
import UseCaseFormContainer from './use-case-form';
import DataPointGroupsContainer from './data-point-groups';
import DataSourceFormContainer from './data-source-form';
import UseCaseCategoryFormContainer from './use-case-category-form';
import SectionFormContainer from './section-form';

function Configuration({history: {push: redirect}}) {
  const {user} = User.useContainer();
  const {company} = Company.useContainer();
  const {
    categories,
    fetchCategories,
    deleteCategory,
  } = UseCaseCategories.useContainer();
  const {
    dataPointGroups,
    fetchDataPointGroups,
    deleteDataPointGroups,
  } = DataPointGroups.useContainer();
  const {
    dataSources,
    fetchDataSources,
    deleteDataSource,
  } = DataSources.useContainer();
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
    fetchDataDisplayOrder,
  } = DataDisplayOrder.useContainer();

  useEffect(() => {
    fetchCategories();
    fetchDataPointGroups();
    fetchDataSources();
    fetchDataDisplayOrder();
  }, [
    fetchCategories,
    fetchDataPointGroups,
    fetchDataSources,
    fetchDataDisplayOrder,
  ]);

  const onDataDragEnd = ({dataKey, list}) => {
    editDataDisplayOrder({companyId: company.id, list, dataKey});
  };

  return (
    <>
      <Route
        exact
        path="/data"
        render={() => (
          <Layout
            email={user && user.email}
            companyName={company && company.name}
          >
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
                onSectionEditClick={() => redirect(`/data/section/0`)}
                onDataEditClick={({id}) =>
                  redirect(`/data/use-case-categories/${id}/use-cases`)
                }
                onDataDeleteClick={({id}) => deleteCategory({id})}
                sectionTitle="How we use your data"
                sectionDescription={R.path(
                  ['personalization', 'sections', 0],
                  company,
                )}
                translationId="use-case-category"
                addBtnConfig={{
                  title: 'New category',
                  onClick: () => redirect(`/data/use-case-categories`),
                }}
                tipText="Categories help organise your data permissions into recognisable groups for your users."
              />
              <Configure
                configBoxId={2}
                data={dataPointGroups}
                fetching={
                  !dataDisplayOrder || !dataDisplayOrder.dataPointGroups.length
                }
                dataComponent={props => (
                  <DataBox
                    deleteConfirmationText="Are you sure you want to delete this data object?"
                    {...props}
                  />
                )}
                dataDisplayOrder={
                  dataDisplayOrder ? dataDisplayOrder.dataPointGroups : []
                }
                onDataDragEnd={onDataDragEnd}
                dataKey="dataPointGroups"
                onDataEditClick={({id}) =>
                  redirect(`/data/data-point-groups/${id}`)
                }
                onDataDeleteClick={({id}) => deleteDataPointGroups({id})}
                sectionTitle="Your data"
                onSectionEditClick={() => redirect(`/data/section/1`)}
                sectionDescription={R.path(
                  ['personalization', 'sections', 1],
                  company,
                )}
                translationId="data-point-groups"
                addBtnConfig={{
                  title: 'New data object',
                  onClick: () => redirect(`/data/data-point-groups`),
                }}
                tipText="Data objects are something maybe but you would put a database in a fish bowl."
              />
              <Configure
                configBoxId={3}
                data={dataSources}
                fetching={
                  !dataDisplayOrder || !dataDisplayOrder.dataSources.length
                }
                dataComponent={props => (
                  <DataBox
                    deleteConfirmationText="Are you sure you want to delete this data source?"
                    {...props}
                  />
                )}
                dataDisplayOrder={
                  dataDisplayOrder ? dataDisplayOrder.dataSources : []
                }
                onDataDragEnd={onDataDragEnd}
                dataKey="dataSources"
                onSectionEditClick={() => redirect(`/data/section/2`)}
                onDataEditClick={({id}) => redirect(`/data/data-sources/${id}`)}
                onDataDeleteClick={({id}) => deleteDataSource({id})}
                sectionTitle="Data sources"
                sectionDescription={R.path(
                  ['personalization', 'sections', 2],
                  company,
                )}
                translationId="data-sources"
                addBtnConfig={{
                  title: 'New data source',
                  onClick: () => redirect(`/data/data-sources`),
                }}
                tipText="Where do we get your data"
              />
            </Content>
          </Layout>
        )}
      />
      <Route
        exact
        path="/data/use-case-categories"
        render={UseCaseCategoryFormContainer}
      />
      <Route
        exact
        path="/data/use-case-categories/:useCaseCategoryId"
        render={UseCaseCategoryFormContainer}
      />
      <Route
        exact
        path="/data/use-case-categories/:useCaseCategoryId/use-cases"
        render={UseCaseCategoryUseCases}
      />
      <Route
        exact
        path="/data/use-case-categories/:useCaseCategoryId/use-cases/form"
        render={UseCaseFormContainer}
      />
      <Route
        exact
        path="/data/use-case-categories/:useCaseCategoryId/use-cases/form/:useCaseId"
        render={UseCaseFormContainer}
      />
      <Route
        exact
        path="/data/data-point-groups"
        render={DataPointGroupsContainer}
      />
      <Route
        exact
        path="/data/data-point-groups/:dataPointGroupsId"
        render={DataPointGroupsContainer}
      />
      <Route exact path="/data/data-sources" render={DataSourceFormContainer} />
      <Route
        exact
        path="/data/data-sources/:dataSourceId"
        render={DataSourceFormContainer}
      />
      <Route
        exact
        path="/data/section/:sectionId"
        render={SectionFormContainer}
      />
    </>
  );
}

export default withRouter(Configuration);
