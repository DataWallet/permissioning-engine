import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import UseCase from '@datawallet/ui/components/dashboard/use-case';
import Back from '@datawallet/ui/components/back';
import UseCaseCategories from '../../state/use-case-categories';
import UseCaseState from '../../state/use-cases';
import Notification from '../../state/notifications';

function UseCaseCategory({
  match: {
    params: {useCaseCategoryId},
  },
  history: {push: redirect},
}) {
  const {
    categories,
    editUseCasesDisplayOrder,
  } = UseCaseCategories.useContainer();

  const {
    useCases,
    fetchUseCases,
    editUseCase,
    deleteUseCase,
    fetching,
  } = UseCaseState.useContainer();

  const [selectedCategory, setSelectedCategory] = useState(null);
  const {notify} = Notification.useContainer();

  useEffect(() => {
    setSelectedCategory(categories[useCaseCategoryId]);
  }, [categories, useCaseCategoryId]);

  useEffect(() => {
    if (selectedCategory) {
      fetchUseCases({useCaseCategoryId: selectedCategory.id});
    }
  }, [selectedCategory, fetchUseCases]);

  const handleUseCaseToggleChange = ({useCaseId, checked, ...useCase}) => {
    editUseCase({id: useCaseId, optInByDefault: checked, ...useCase});
    notify({
      message: 'Use case default settings changed successfully!',
      type: 'SUCCESS',
    });
  };

  const onDataDragEnd = ({list}) => {
    editUseCasesDisplayOrder({
      id: useCaseCategoryId,
      useCasesDisplayOrder: list,
    });
    notify({message: 'Display order changed successfully!', type: 'SUCCESS'});
  };

  return (
    <Content>
      <Back url="/data-mapping/permissions" />
      <Configure
        configBoxId={4}
        sectionTitle={selectedCategory && selectedCategory.title}
        sectionDescription={selectedCategory && selectedCategory.description}
        data={useCases}
        fetching={fetching}
        dataKey="useCases"
        onDataDragEnd={onDataDragEnd}
        dataComponent={props => (
          <UseCase
            onToggleChange={uc => handleUseCaseToggleChange(uc)}
            {...props}
          />
        )}
        onDataEditClick={({id}) =>
          redirect(
            `/data-mapping/permissions/use-case-categories/${selectedCategory &&
              selectedCategory.id}/use-cases/form/${id}`,
          )
        }
        onDataDeleteClick={({id}) => {
          deleteUseCase({id, useCaseCategoryId});
          notify({message: 'Use case deleted successfully!', type: 'SUCCESS'});
        }}
        dataDisplayOrder={
          selectedCategory ? selectedCategory.useCasesDisplayOrder : []
        }
        onSectionEditClick={() =>
          redirect(
            `/data-mapping/permissions/use-case-categories/${selectedCategory.id}`,
          )
        }
        translationId="use-case"
        addBtnConfig={{
          title: 'New use case',
          onClick: () =>
            redirect({
              pathname: `/data-mapping/permissions/use-case-categories/${selectedCategory &&
                selectedCategory.id}/use-cases/form`,
            }),
        }}
        tipText="Add use cases to give your users fine grained control over their data within your organisation."
      />
    </Content>
  );
}

export default withRouter(UseCaseCategory);
