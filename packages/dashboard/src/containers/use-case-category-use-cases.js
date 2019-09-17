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
    editUseCase,
    deleteUseCase,
  } = UseCaseState.useContainer();
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    setSelectedCategory(
      categories ? categories.find(cat => cat.id === useCaseCategoryId) : {},
    );
  }, [categories, useCaseCategoryId]);

  useEffect(() => {
    if (selectedCategory) {
      fetchUseCases({useCaseCategoryId: selectedCategory.id});
    }
  }, [selectedCategory, fetchUseCases]);

  const handleUseCaseToggleChange = ({useCaseId, checked, ...useCase}) => {
    editUseCase({id: useCaseId, defaultSetting: checked, ...useCase});
  };

  return (
    <Content>
      <Back url="/data" />
      <Configure
        sectionTitle={selectedCategory && selectedCategory.title}
        sectionDescription={selectedCategory && selectedCategory.description}
        onSectionEditClick={() =>
          redirect(`/data/use-case-categories/${selectedCategory.id}`)
        }
        translationId="use-case"
        addBtnConfig={{
          title: 'New use case',
          onClick: () =>
            redirect({
              pathname: `/data/use-case-categories/${selectedCategory &&
                selectedCategory.id}/use-cases/new`,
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
                      selectedCategory.id}/use-cases/${useCaseId}`,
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
