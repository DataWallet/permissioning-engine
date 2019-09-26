import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import CategoryForm from '@datawallet/ui/screens/admin/configure/create-category';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';
import UseCaseCategories from '../state/use-case-categories';

const DEFAULT_FORM = {id: null, title: '', description: ''};

function UseCaseCategoryFormContainer({
  match: {
    params: {useCaseCategoryId},
  },
  history: {push: redirect},
}) {
  const {
    categories,
    createCategory,
    editCategory,
  } = UseCaseCategories.useContainer();

  const [form, setForm] = useState(DEFAULT_FORM);

  useEffect(() => {
    setForm(categories[useCaseCategoryId] || DEFAULT_FORM);
  }, [categories, useCaseCategoryId]);

  const onSubmitUseCaseCategory = () => {
    const {id} = form;
    if (id) {
      editCategory(form);
      redirect(`/data/use-case-categories/${useCaseCategoryId}/use-cases`);
    } else {
      createCategory(form);
      redirect('/data');
    }
  };

  const handleInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  return (
    <Content>
      {useCaseCategoryId && (
        <Back
          url={`/data/use-case-categories/${useCaseCategoryId}/use-cases`}
        />
      )}
      {!useCaseCategoryId && <Back url="/data" />}
      <RoundedBox
        render={() => (
          <CategoryForm
            {...form}
            onSubmit={onSubmitUseCaseCategory}
            onInputChange={handleInputChange}
          />
        )}
      />
    </Content>
  );
}

export default withRouter(UseCaseCategoryFormContainer);
