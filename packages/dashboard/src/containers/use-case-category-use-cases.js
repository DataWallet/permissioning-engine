import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import UseCase from '@datawallet/ui/components/dashboard/use-case';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';
import UseCaseCategories from '../state/use-case-categories';
import UseCaseState from '../state/use-cases';

function UseCaseCategory({
  match: {
    params: {useCaseCategoryId},
  },
  history: {push: redirect},
}) {
  const {categories} = UseCaseCategories.useContainer();

  const {
    useCases,
    fetchUseCases,
    resetUseCases,
    editUseCase,
    deleteUseCase,
  } = UseCaseState.useContainer();
  const [selectedCategory, setSelectedCategory] = useState(null);

  const selectCategory = () => {
    setSelectedCategory(
      categories ? categories.find(cat => cat.id === useCaseCategoryId) : {},
    );
  };

  useEffect(() => {
    if (categories && !selectedCategory) {
      selectCategory();
      resetUseCases();
    }
  });
  useEffect(() => {
    if (selectedCategory && selectedCategory.id !== useCaseCategoryId) {
      selectCategory();
      resetUseCases();
    }
  });
  useEffect(() => {
    if (selectedCategory && !useCases)
      fetchUseCases({useCaseCategoryId: selectedCategory.id});
  });

  const handleUseCaseToggleChange = ({useCaseId, checked, ...useCase}) => {
    editUseCase({id: useCaseId, defaultSetting: checked, ...useCase});
  };

  return (
    <Content>
      <Back url="/data/use-case-categories" />
      <Configure
        sectionTitle={selectedCategory && selectedCategory.title}
        sectionDescription={selectedCategory && selectedCategory.description}
        onSectionEditClick={() =>
          redirect(`/data/use-case-categories/${selectedCategory.id}/edit`)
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
                onDeleteClick={({id}) => deleteUseCase({id})}
                onToggleChange={uc => handleUseCaseToggleChange(uc)}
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
}

export default withRouter(UseCaseCategory);
