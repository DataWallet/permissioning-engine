import React, {useEffect, useState} from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import CategoryForm from '@datawallet/ui/screens/admin/configure/create-category';
import DataObjectForm from '@datawallet/ui/screens/admin/configure/create-data-object';
import UseCaseCategories from '../state/use-case-categories';
import DataPointsGroup from '../state/data-points-group';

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

  return (
    <Content>
      <Route
        exact
        path="/data"
        render={() => (
          <>
            <Configure
              data={categories}
              initForm={initForm}
              resetForm={resetForm}
              modalContent={
                <CategoryForm
                  {...form}
                  onSubmit={onSubmitUseCaseCategory}
                  onInputChange={handleInputChange}
                />
              }
              handleSectionEdit={() => {}}
              handleDataSubmit={onSubmitUseCaseCategory}
              handleDataEdit={({id}) => redirect(`/data/use-cases/${id}`)}
              sectionTitle="How we use your data"
              sectionDescription="We use your data to improve GM services and occasionally share data with our partners. Choose how we can use your data with the settings below."
              translationId="use-case-category"
              addBtnConfig={{title: 'New category'}}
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
              handleDataEdit={dataPoint => editDataPointsGroup(dataPoint)}
              sectionTitle="Your data"
              sectionDescription="Select the data you’d like to download, and we’ll prepare a copy for you. You can also request to have your data deleted. This process may take up to seven days."
              translationId="use-case-category"
              addBtnConfig={{title: 'New data object'}}
              tipText="Data objects are something maybe but you would put a database in a fish bowl."
            />
          </>
        )}
      />
      <Route
        exact
        path="/data/use-cases/:useCaseCategoryId"
        render={({
          match: {
            params: {useCaseCategoryId},
          },
        }) => {
          const selectedCategory = categories
            ? categories.find(cat => cat.id === useCaseCategoryId)
            : {};
          if (selectedCategory.id && !form.id) setForm(selectedCategory);
          return (
            <Configure
              modalContent={
                <CategoryForm
                  {...form}
                  onSubmit={onSubmitUseCaseCategory}
                  onInputChange={handleInputChange}
                />
              }
              initForm={initForm}
              resetForm={resetForm}
              sectionTitle={selectedCategory.title}
              sectionDescription={selectedCategory.description}
              translationId="use-case"
              addBtnConfig={{title: 'New use case'}}
              tipText="Add use cases to give your users fine grained control over their data within your organisation."
            />
          );
        }}
      />
    </Content>
  );
}

export default withRouter(Configuration);
