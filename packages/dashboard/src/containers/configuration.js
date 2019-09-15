import React, {useEffect} from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import UseCaseCategories from '../state/use-case-categories';
import UseCaseCategoryUseCases from './use-case-category-use-cases';
import DataPointsGroup from '../state/data-points-group';
import User from '../state/user';
import Company from '../state/company';
import UseCaseContainer from './use-case';
import DataPointsGroupContainer from './data-points-group';
import UseCaseCategoryContainer from './use-case-category';

function Configuration({history: {push: redirect}}) {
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
  const {user} = User.useContainer();
  const {company} = Company.useContainer();

  useEffect(() => {
    fetchCategories();
    fetchDataPointsGroup();
  }, []);

  return (
    <>
      <Route
        exact
        path="/data/use-case-categories"
        render={() => (
          <Layout
            email={user && user.email}
            companyName={company && company.name}
          >
            <Content>
              <Configure
                data={categories}
                onSectionEditClick={() => {}}
                onDataEditClick={({id}) =>
                  redirect(`/data/use-case-categories/${id}/use-cases`)
                }
                onDataDeleteClick={({id}) => deleteCategory({id})}
                sectionTitle="How we use your data"
                sectionDescription="We use your data to improve GM services and occasionally share data with our partners. Choose how we can use your data with the settings below."
                translationId="use-case-category"
                addBtnConfig={{
                  title: 'New category',
                  onClick: () => redirect(`/data/use-case-categories/create`),
                }}
                tipText="Categories help organise your data permissions into recognisable groups for your users."
              />
              <Configure
                data={dataPoints}
                handleSectionEdit={() => {}}
                onDataEditClick={({id}) =>
                  redirect(
                    `/data/use-case-categories/data-points-group/${id}/edit`,
                  )
                }
                onDataDeleteClick={({id}) => deleteDataPointsGroup({id})}
                sectionTitle="Your data"
                sectionDescription="Select the data you’d like to download, and we’ll prepare a copy for you. You can also request to have your data deleted. This process may take up to seven days."
                translationId="use-case-category"
                addBtnConfig={{
                  title: 'New data object',
                  onClick: () =>
                    redirect(
                      `/data/use-case-categories/data-points-group/create`,
                    ),
                }}
                tipText="Data objects are something maybe but you would put a database in a fish bowl."
              />
            </Content>
          </Layout>
        )}
      />
      <Route
        exact
        path="/data/use-case-categories/:useCaseCategoryId/use-cases/create/:useCaseId"
        render={UseCaseContainer}
      />
      <Route
        exact
        path="/data/use-case-categories/:useCaseCategoryId/use-cases/create"
        render={UseCaseContainer}
      />
      <Route
        exact
        path="/data/use-case-categories/create"
        render={UseCaseCategoryContainer}
      />
      <Route
        exact
        path="/data/use-case-categories/:useCaseCategoryId/edit"
        render={UseCaseCategoryContainer}
      />
      <Route
        exact
        path="/data/use-case-categories/:useCaseCategoryId/use-cases"
        render={UseCaseCategoryUseCases}
      />
      <Route
        exact
        path="/data/use-case-categories/data-points-group/:dataPointsGroupId/edit"
        render={DataPointsGroupContainer}
      />
      <Route
        exact
        path="/data/use-case-categories/data-points-group/create"
        render={DataPointsGroupContainer}
      />
    </>
  );
}

export default withRouter(Configuration);
