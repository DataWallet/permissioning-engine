import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import UseCaseForm from '@datawallet/ui/screens/admin/configure/create-use-case';
import Back from '@datawallet/ui/components/back';
import DataPointsGroup from '../state/data-points-group';
import UseCaseContainer from '../state/use-cases';

function UseCase({
  match: {
    params: {useCaseCategoryId, useCaseId},
  },
  history: {push: redirect},
}) {
  const {
    useCase,
    fetchUseCase,
    createUseCase,
  } = UseCaseContainer.useContainer();

  const {dataPoints, fetchDataPointsGroup} = DataPointsGroup.useContainer();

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
    fetchDataPointsGroup();
  }, []);

  useEffect(() => {
    if (!useCase && useCaseId) {
      console.log(useCaseId);
      fetchUseCase({id: useCaseId});
    }
    if (!form.id && useCase) {
      setForm({
        ...useCase,
        selectedDataPointsGroup: useCase.dataPointsGroup.map(dp => ({
          value: dp.id,
          label: dp.title,
        })),
      });
    }
  });

  const handleInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  const handleToggleChange = value => {
    setForm({...form, defaultOpt: value});
  };

  const handleSelectChange = values => {
    setForm({...form, selectedDataPointsGroup: values});
  };
  const handleSubmit = () => {
    createUseCase({
      ...form,
      useCaseCategoryId,
      dataPointsGroup: form.selectedDataPointsGroup.map(d => ({id: d.value})),
    });
    redirect(`/data/use-case-categories/${useCaseCategoryId}/use-cases`);
  };
  return (
    <Content>
      <Back url={`/data/use-case-categories/${useCaseCategoryId}/use-cases`} />
      <UseCaseForm
        dataPointsGroup={dataPoints}
        onToggleChange={handleToggleChange}
        onSelectChange={handleSelectChange}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        {...form}
      />
    </Content>
  );
}

export default withRouter(UseCase);
