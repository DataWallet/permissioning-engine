import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import UseCaseForm from '@datawallet/ui/screens/admin/configure/create-use-case';
import Back from '@datawallet/ui/components/back';
import DataPointGroups from '../state/data-point-groups';
import UseCaseContainer from '../state/use-cases';

function UseCase({
  match: {
    params: {useCaseCategoryId, useCaseId},
  },
  history: {push: redirect},
}) {
  const {
    fetchUseCase,
    createUseCase,
    editUseCase,
  } = UseCaseContainer.useContainer();

  const {allDataPointGroups} = DataPointGroups.useContainer();

  const [form, setForm] = useState({
    id: null,
    title: '',
    shortDescription: '',
    longDescription: '',
    defaultSetting: true,
    warningMessage: '',
    requiredMessage: '',
    selectedDataPointsGroup: [],
  });

  useEffect(() => {
    const getUseCase = async () => {
      const result = await fetchUseCase({id: useCaseId, useCaseCategoryId});
      setForm({
        ...result,
        selectedDataPointsGroup: result.dataPointsGroup.map(dp => ({
          value: dp.id,
          label: dp.title,
        })),
      });
    };
    getUseCase();
  }, [fetchUseCase, useCaseId, useCaseCategoryId]);

  const handleInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  const handleToggleChange = value => {
    setForm({...form, defaultSetting: value});
  };

  const handleSelectChange = values => {
    setForm({...form, selectedDataPointsGroup: values});
  };
  const handleSubmit = () => {
    const {selectedDataPointsGroup} = form;
    const dpg = selectedDataPointsGroup
      ? selectedDataPointsGroup.map(d => ({id: d.value}))
      : [];

    if (form.id) {
      editUseCase({...form, dataPointsGroup: dpg});
      return redirect(
        `/data/use-case-categories/${useCaseCategoryId}/use-cases`,
      );
    }
    createUseCase({
      ...form,
      useCaseCategoryId,
      dataPointsGroup: dpg,
    });
    return redirect(`/data/use-case-categories/${useCaseCategoryId}/use-cases`);
  };

  return (
    <Content>
      <Back url={`/data/use-case-categories/${useCaseCategoryId}/use-cases`} />

      <UseCaseForm
        {...form}
        dataPointsGroup={allDataPointGroups}
        onToggleChange={handleToggleChange}
        onSelectChange={handleSelectChange}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
      />
    </Content>
  );
}

export default withRouter(UseCase);
