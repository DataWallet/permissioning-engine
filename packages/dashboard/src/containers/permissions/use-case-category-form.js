import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import CategoryForm from '@datawallet/ui/screens/admin/configure/create-category';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';
import UseCaseCategories from '../../state/use-case-categories';
import Notification from '../../state/notifications';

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
    fetching,
  } = UseCaseCategories.useContainer();
  const {notify} = Notification.useContainer();

  const [form, setForm] = useState(DEFAULT_FORM);

  useEffect(() => {
    if (!fetching) {
      setForm(categories[useCaseCategoryId] || DEFAULT_FORM);
    }
  }, [categories, fetching, useCaseCategoryId]);

  const onSubmitUseCaseCategory = async () => {
    const {id} = form;
    if (id) {
      await editCategory(form);
      redirect(
        `/data-mapping/permissions/use-case-categories/${useCaseCategoryId}/use-cases`,
      );
      notify({
        message: 'Use case category edited successfully!',
        type: 'SUCCESS',
      });
    } else {
      const {id: newUseCaseCategoryId} = await createCategory(form);
      redirect(
        `/data-mapping/permissions/use-case-categories/${newUseCaseCategoryId}/use-cases`,
      );
      notify({
        message: 'Use case category added successfully!',
        type: 'SUCCESS',
      });
    }
  };

  const handleInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  return (
    <Content>
      {useCaseCategoryId && (
        <Back
          url={`/data-mapping/permissions/use-case-categories/${useCaseCategoryId}/use-cases`}
        />
      )}
      {!useCaseCategoryId && <Back url="/data-mapping/permissions" />}
      <RoundedBox
        render={() => (
          <CategoryForm
            {...form}
            onSubmit={onSubmitUseCaseCategory}
            onInputChange={handleInputChange}
            fetching={fetching}
          />
        )}
      />
    </Content>
  );
}

export default withRouter(UseCaseCategoryFormContainer);
