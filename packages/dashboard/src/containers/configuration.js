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
import DataPointsGroup from '../state/data-points-group';
import DataSources from '../state/data-sources';
import DataDisplayOrder from '../state/data-display-order';
import User from '../state/user';
import Company from '../state/company';
import UseCaseFormContainer from './use-case-form';
import DataPointsGroupContainer from './data-points-group';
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
    dataPoints,
    fetchDataPointsGroup,
    deleteDataPointsGroup,
  } = DataPointsGroup.useContainer();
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
    fetchDataPointsGroup();
    fetchDataSources();
    fetchDataDisplayOrder();
  }, [
    fetchCategories,
    fetchDataPointsGroup,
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
                dataComponent={props => <DataBox {...props} />}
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
                data={dataPoints}
                fetching={
                  !dataDisplayOrder || !dataDisplayOrder.dataPointsGroup.length
                }
                dataComponent={props => <DataBox {...props} />}
                dataDisplayOrder={
                  dataDisplayOrder ? dataDisplayOrder.dataPointsGroup : []
                }
                onDataDragEnd={onDataDragEnd}
                dataKey="dataPointsGroup"
                onDataEditClick={({id}) =>
                  redirect(`/data/data-points-group/${id}`)
                }
                onDataDeleteClick={({id}) => deleteDataPointsGroup({id})}
                sectionTitle="Your data"
                onSectionEditClick={() => redirect(`/data/section/1`)}
                sectionDescription={R.path(
                  ['personalization', 'sections', 1],
                  company,
                )}
                translationId="data-points-group"
                addBtnConfig={{
                  title: 'New data object',
                  onClick: () => redirect(`/data/data-points-group`),
                }}
                tipText="Data objects are something maybe but you would put a database in a fish bowl."
              />
              <Configure
                configBoxId={3}
                data={dataSources}
                fetching={
                  !dataDisplayOrder || !dataDisplayOrder.dataSources.length
                }
                dataComponent={props => <DataBox {...props} />}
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
        path="/data/use-case-categories/:useCaseCategoryId/use-cases/new"
        render={UseCaseFormContainer}
      />
      <Route
        exact
        path="/data/use-case-categories/:useCaseCategoryId/use-cases/:useCaseId"
        render={UseCaseFormContainer}
      />
      <Route
        exact
        path="/data/data-points-group"
        render={DataPointsGroupContainer}
      />
      <Route
        exact
        path="/data/data-points-group/:dataPointsGroupId"
        render={DataPointsGroupContainer}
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
