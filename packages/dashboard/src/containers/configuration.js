import React, {useEffect, useState} from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import DataObjectForm from '@datawallet/ui/screens/admin/configure/create-data-object';
import UseCase from '@datawallet/ui/components/dashboard/use-case';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';
import UseCaseCategories from '../state/use-case-categories';
import UseCaseState from '../state/use-cases';
import DataPointsGroup from '../state/data-points-group';
import UseCaseContainer from './use-case';
import UseCaseCategoryContainer from './use-case-category';

function Configuration({history: {push: redirect}}) {
  const {
    categories,
    fetchCategories,
    createCategory,
    editCategory,
  } = UseCaseCategories.useContainer();
  const {
    dataPoints,
    fetchDataPointsGroup,
    createDataPointsGroup,
    editDataPointsGroup,
  } = DataPointsGroup.useContainer();
  const {useCases, fetchUseCases} = UseCaseState.useContainer();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [form, setForm] = useState({id: null, title: '', description: ''});

  const handleInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  const initForm = item => {
    setForm({...item});
  };

  const resetForm = () => {
    setForm({id: null, title: '', description: ''});
  };

  const onSubmitUseCaseCategory = () => {
    const {id} = form;
    if (id) {
      editCategory(form);
    } else {
      createCategory(form);
    }
    resetForm();
  };

  const onSubmitDataPointsGroup = () => {
    const {id} = form;
    if (id) {
      editDataPointsGroup(form);
    } else {
      createDataPointsGroup(form);
    }
    resetForm();
  };

  useEffect(() => {
    fetchCategories();
    fetchDataPointsGroup();
  }, []);
  useEffect(() => {
    if (selectedCategory && !useCases) {
      fetchUseCases({useCaseCategoryId: selectedCategory.id});
    }
  });

  return (
    <>
      <Route
        exact
        path="/data/use-case-categories"
        render={() => (
          <Layout>
            <Content>
              <Configure
                data={categories}
                initForm={initForm}
                resetForm={resetForm}
                onSectionEditClick={() => {}}
                onDataEditClick={({id}) =>
                  redirect(`/data/use-case-categories/${id}/use-cases`)
                }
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
                initForm={initForm}
                resetForm={resetForm}
                modalContent={
                  <DataObjectForm
                    {...form}
                    onSubmit={onSubmitDataPointsGroup}
                    onInputChange={handleInputChange}
                  />
                }
                handleSectionEdit={() => {}}
                handleDataSubmit={onSubmitUseCaseCategory}
                onDataEditClick={dataPoint => editDataPointsGroup(dataPoint)}
                sectionTitle="Your data"
                sectionDescription="Select the data you’d like to download, and we’ll prepare a copy for you. You can also request to have your data deleted. This process may take up to seven days."
                translationId="use-case-category"
                addBtnConfig={{title: 'New data object'}}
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
        render={({
          match: {
            params: {useCaseCategoryId},
          },
        }) => {
          if (!selectedCategory && categories)
            setSelectedCategory(
              categories
                ? categories.find(cat => cat.id === useCaseCategoryId)
                : {},
            );
          if (selectedCategory && !form.id) setForm(selectedCategory);
          return (
            <Content>
              <Back url="/data/use-case-categories" />
              <Configure
                initForm={initForm}
                resetForm={resetForm}
                sectionTitle={selectedCategory && selectedCategory.title}
                sectionDescription={
                  selectedCategory && selectedCategory.description
                }
                onSectionEditClick={() =>
                  redirect(
                    `/data/use-case-categories/${selectedCategory.id}/edit`,
                  )
                }
                translationId="use-case"
                addBtnConfig={{
                  title: 'New use case',
                  onClick: () =>
                    redirect({
                      pathname: `/data/use-case-categories/${selectedCategory &&
                        selectedCategory.id}/use-cases/create`,
                    }),
                }}
                tipText="Add use cases to give your users fine grained control over their data within your organisation."
              />
              {useCases &&
                useCases.map(useCase => (
                  <RoundedBox
                    render={() => (
                      <UseCase
                        onEditClick={({useCaseId}) =>
                          redirect(
                            `/data/use-case-categories/${selectedCategory &&
                              selectedCategory.id}/use-cases/create/${useCaseId}`,
                          )
                        }
                        {...useCase}
                      />
                    )}
                  />
                ))}
            </Content>
          );
        }}
      />
    </>
  );
}

export default withRouter(Configuration);
